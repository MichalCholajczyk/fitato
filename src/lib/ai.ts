import Anthropic from "@anthropic-ai/sdk";
import type { BetaContentBlockParam } from "@anthropic-ai/sdk/resources/beta/messages/messages";

export const AI_MODEL = "claude-opus-5-5";

export interface Estimate {
  name: string;
  portion: string;
  kcal: number;
  protein_g: number;
  fat_g: number;
  carbs_g: number;
  confidence: "low" | "medium" | "high";
  comment: string;
}

export class AiError extends Error {
  readonly aborted: boolean;
  constructor(message: string, aborted = false) {
    super(message);
    this.aborted = aborted;
  }
}

const ESTIMATE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["is_food", "name", "portion", "kcal", "protein_g", "fat_g", "carbs_g", "confidence", "comment"],
  properties: {
    is_food: { type: "boolean" },
    name: { type: "string" },
    portion: { type: "string" },
    kcal: { type: "number" },
    protein_g: { type: "number" },
    fat_g: { type: "number" },
    carbs_g: { type: "number" },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    comment: { type: "string" },
  },
};

const SYSTEM_PROMPT = `Jesteś dietetykiem w aplikacji Fitato do liczenia kalorii. Na podstawie zdjęcia i/lub opisu oszacuj wartości odżywcze CAŁEJ porcji, którą widać albo którą opisano.
- Gramatura i składniki podane w opisie są ważniejsze niż to, co widać na zdjęciu.
- Uwzględnij prawdopodobne ukryte składniki: tłuszcz do smażenia, sosy, masło, cukier w napojach.
- name: krótka polska nazwa dania, np. „Kotlet schabowy z ziemniakami i mizerią”.
- portion: szacowana wielkość porcji, np. „ok. 450 g” albo „1 szklanka (250 ml)”.
- kcal, protein_g, fat_g, carbs_g: wartości dla całej porcji.
- confidence: low, medium albo high, zależnie od tego, jak pewny jest szacunek.
- comment: jedno lub dwa zdania po polsku z przyjętymi założeniami, np. gramaturą składników.
- Jeśli nie ma tu jedzenia ani napoju, ustaw is_food na false, liczby na 0, a teksty zostaw puste.`;

const MAX_KCAL = 5000;
const MAX_MACRO_G = 500;

function finiteInRange(v: unknown, max: number): v is number {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= max;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Sprawdza odpowiedź modelu. Zwraca null, gdy to nie jedzenie; rzuca AiError, gdy wynik jest niepoprawny. */
export function parseEstimate(raw: unknown): Estimate | null {
  const invalid = new AiError("Szacunek wygląda nieprawidłowo. Spróbuj ponownie albo wpisz ręcznie.");
  if (typeof raw !== "object" || raw === null) throw invalid;
  const r = raw as Record<string, unknown>;
  if (r.is_food === false) return null;
  if (r.is_food !== true || typeof r.name !== "string" || !r.name.trim()) throw invalid;
  if (!finiteInRange(r.kcal, MAX_KCAL)) throw invalid;
  for (const key of ["protein_g", "fat_g", "carbs_g"]) {
    if (!finiteInRange(r[key], MAX_MACRO_G)) throw invalid;
  }
  const confidence = r.confidence === "high" || r.confidence === "medium" ? r.confidence : "low";
  return {
    name: r.name.trim().slice(0, 120),
    portion: typeof r.portion === "string" ? r.portion.trim().slice(0, 60) : "",
    kcal: Math.round(r.kcal as number),
    protein_g: round1(r.protein_g as number),
    fat_g: round1(r.fat_g as number),
    carbs_g: round1(r.carbs_g as number),
    confidence,
    comment: typeof r.comment === "string" ? r.comment.trim().slice(0, 400) : "",
  };
}

function toAiError(err: unknown): AiError {
  if (err instanceof Anthropic.APIUserAbortError) return new AiError("Anulowano.", true);
  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
    return new AiError("Klucz API nie działa. Sprawdź go w profilu.");
  }
  if (err instanceof Anthropic.RateLimitError) {
    return new AiError("Za dużo zapytań naraz. Odczekaj chwilę i spróbuj ponownie.");
  }
  if (err instanceof Anthropic.BadRequestError) {
    return /credit balance/i.test(err.message)
      ? new AiError("Brak środków na koncie Anthropic. Doładuj konto i spróbuj ponownie.")
      : new AiError("Claude nie przyjął tego zapytania. Spróbuj innego zdjęcia albo wpisz ręcznie.");
  }
  if (err instanceof Anthropic.APIConnectionError) {
    return new AiError("Brak połączenia z Claude. Sprawdź internet i spróbuj ponownie.");
  }
  if (err instanceof Anthropic.APIError) {
    return new AiError("Claude jest teraz przeciążony. Spróbuj za chwilę.");
  }
  return new AiError("Nie udało się oszacować. Spróbuj ponownie albo wpisz ręcznie.");
}

function client(apiKey: string, maxRetries: number) {
  // Klucz należy do użytkownika i zostaje w jego przeglądarce, więc wywołanie z przeglądarki jest zamierzone.
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries });
}

export async function estimateFood(opts: {
  apiKey: string;
  imageBase64?: string;
  description?: string;
  signal?: AbortSignal;
}): Promise<Estimate | null> {
  const content: BetaContentBlockParam[] = [];
  if (opts.imageBase64) {
    content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: opts.imageBase64 } });
  }
  const description = opts.description?.trim();
  content.push({
    type: "text",
    text: description ? `Opis od użytkownika: ${description}` : "Brak opisu, oceń na podstawie zdjęcia.",
  });

  let response;
  try {
    response = await client(opts.apiKey, 1).beta.messages.create(
      {
        model: AI_MODEL,
        max_tokens: 16000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEM_PROMPT,
        output_config: { effort: "low", format: { type: "json_schema", schema: ESTIMATE_SCHEMA } },
        messages: [{ role: "user", content }],
      },
      { signal: opts.signal },
    );
  } catch (err) {
    throw toAiError(err);
  }

  if (response.stop_reason === "refusal") {
    throw new AiError("Claude odmówił oszacowania. Spróbuj innego zdjęcia albo wpisz ręcznie.");
  }
  const text = response.content.find((block) => block.type === "text");
  if (response.stop_reason === "max_tokens" || !text || text.type !== "text") {
    throw new AiError("Claude nie dokończył odpowiedzi. Spróbuj ponownie.");
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text.text);
  } catch {
    throw new AiError("Claude zwrócił nieczytelną odpowiedź. Spróbuj ponownie.");
  }
  return parseEstimate(raw);
}

/** Sprawdza klucz darmowym zapytaniem o listę modeli. */
export async function verifyApiKey(apiKey: string): Promise<"ok" | "invalid" | "unknown"> {
  try {
    await client(apiKey, 0).models.list({ limit: 1 });
    return "ok";
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
      return "invalid";
    }
    return "unknown";
  }
}

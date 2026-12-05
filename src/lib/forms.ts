// Zamiana tekstu z pól formularzy na liczby (i z powrotem) oraz walidacja przed zapisem.
// Zakresy są takie same jak reguły `check` w bazie, żeby użytkownik dostał czytelny błąd zamiast błędu serwera.
import { isISODate } from "./dates";
import type { BodyData, Totals } from "./nutrition";
import type { Goal, Sex } from "./types";

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

/** Liczba wpisana w pole: przyjmuje przecinek („12,5”) i spacje. Puste lub błędne pole daje NaN. */
export function parseDecimal(text: string): number {
  const t = text.replace(/\s/g, "").replace(",", ".");
  return t === "" ? NaN : Number(t);
}

/** Liczba do pola formularza, z polskim przecinkiem. */
export function toField(n: number): string {
  return String(n).replace(".", ",");
}

const intFormat = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0 });
const oneDecimalFormat = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 1 });
export const fmtInt = (n: number) => intFormat.format(n);
export const fmt1 = (n: number) => oneDecimalFormat.format(n);

const yearsRules = new Intl.PluralRules("pl-PL");
/** „1 rok”, „22 lata”, „25 lat”. */
export function yearsText(n: number): string {
  const word = { one: "rok", few: "lata" }[yearsRules.select(n) as string] ?? "lat";
  return `${n} ${word}`;
}

const inRange = (n: number, min: number, max: number) => Number.isFinite(n) && n >= min && n <= max;
const round1 = (n: number) => Math.round(n * 10) / 10;

export interface EntryFields {
  name: string;
  portion: string;
  kcal: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface EntryValues {
  name: string;
  portion: string | null;
  kcal: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
}

const MACRO_NAMES = { protein: "Białko", carbs: "Węglowodany", fat: "Tłuszcz" } as const;

export function parseEntry(f: EntryFields): Parsed<EntryValues> {
  const name = f.name.trim();
  if (!name) return { ok: false, error: "Wpisz nazwę posiłku." };
  if (name.length > 120) return { ok: false, error: "Nazwa może mieć najwyżej 120 znaków." };
  const portion = f.portion.trim();
  if (portion.length > 60) return { ok: false, error: "Porcja może mieć najwyżej 60 znaków." };
  const kcal = parseDecimal(f.kcal);
  if (!inRange(kcal, 0, 5000)) return { ok: false, error: "Kalorie: wpisz liczbę od 0 do 5000." };
  const grams = { protein: 0, carbs: 0, fat: 0 };
  for (const key of ["protein", "carbs", "fat"] as const) {
    const v = f[key].trim() === "" ? 0 : parseDecimal(f[key]);
    if (!inRange(v, 0, 500)) return { ok: false, error: `${MACRO_NAMES[key]}: wpisz liczbę od 0 do 500 g.` };
    grams[key] = round1(v);
  }
  return {
    ok: true,
    value: {
      name,
      portion: portion || null,
      kcal: Math.round(kcal),
      protein_g: grams.protein,
      carbs_g: grams.carbs,
      fat_g: grams.fat,
    },
  };
}

export interface BodyFields {
  sex: Sex | "";
  birthDate: string;
  height: string;
  weight: string;
  activityLevel: number;
  goal: Goal | "";
}

export function parseBody(f: BodyFields, today: string): Parsed<BodyData> {
  if (!f.sex) return { ok: false, error: "Wybierz płeć." };
  if (!isISODate(f.birthDate) || f.birthDate < "1900-01-01" || f.birthDate > today) {
    return { ok: false, error: "Podaj poprawną datę urodzenia." };
  }
  const heightCm = parseDecimal(f.height);
  if (!inRange(heightCm, 100, 250)) return { ok: false, error: "Wzrost: wpisz od 100 do 250 cm." };
  const weightKg = parseDecimal(f.weight);
  if (!inRange(weightKg, 30, 300)) return { ok: false, error: "Waga: wpisz od 30 do 300 kg." };
  if (!(f.activityLevel >= 1 && f.activityLevel <= 5)) return { ok: false, error: "Wybierz poziom aktywności." };
  if (!f.goal) return { ok: false, error: "Wybierz swój cel." };
  return {
    ok: true,
    value: {
      sex: f.sex,
      birthDate: f.birthDate,
      heightCm: round1(heightCm),
      weightKg: round1(weightKg),
      activityLevel: f.activityLevel,
      goal: f.goal,
    },
  };
}

export interface TargetFields {
  kcal: string;
  protein: string;
  carbs: string;
  fat: string;
}

export function parseTargets(f: TargetFields): Parsed<Totals> {
  const kcal = parseDecimal(f.kcal);
  if (!inRange(kcal, 800, 10000)) return { ok: false, error: "Cel kalorii: wpisz od 800 do 10 000 kcal." };
  const grams = { protein: 0, carbs: 0, fat: 0 };
  for (const key of ["protein", "carbs", "fat"] as const) {
    const v = parseDecimal(f[key]);
    if (!inRange(v, 0, 2000)) return { ok: false, error: `${MACRO_NAMES[key]}: wpisz cel od 0 do 2000 g.` };
    grams[key] = Math.round(v);
  }
  return { ok: true, value: { kcal: Math.round(kcal), ...grams } };
}

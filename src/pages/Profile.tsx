import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { KeyRound, LogOut, Pencil } from "lucide-react";
import { Potato } from "../components/Potato";
import { Field, FormError } from "../components/ui";
import { getApiKey, maskApiKey, removeApiKey, saveApiKey } from "../lib/apiKey";
import { todayISO } from "../lib/dates";
import { fmt1, fmtInt, yearsText } from "../lib/forms";
import { ACTIVITY_LEVELS, GOALS, ageOn } from "../lib/nutrition";
import { signOut } from "../lib/session";
import type { Profile } from "../lib/types";

export function ProfilePage({ profile, email }: { profile: Profile; email: string }) {
  const name = profile.display_name ?? "Ty";
  const rows = [
    ["Cel", GOALS.find((g) => g.id === profile.goal)?.label],
    ["Aktywność", ACTIVITY_LEVELS[profile.activity_level - 1]?.label],
    ["Dzienne kalorie", `${fmtInt(profile.kcal_target)} kcal`],
    ["Białko", `${fmtInt(profile.protein_g_target)} g`],
    ["Węglowodany", `${fmtInt(profile.carbs_g_target)} g`],
    ["Tłuszcze", `${fmtInt(profile.fat_g_target)} g`],
  ];

  return (
    <>
      <h1 className="flex h-16 items-center text-lg font-medium">Profil</h1>
      <div className="grid gap-3">
        <section className="card flex items-center gap-4 p-5" aria-label="Twoje dane">
          <span
            className="grid size-14 shrink-0 place-items-center rounded-full bg-mint text-2xl font-medium text-on-mint"
            aria-hidden="true"
          >
            {name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold">{name}</h2>
            <p className="text-sm text-ink-2">
              {yearsText(ageOn(profile.birth_date, todayISO()))} · {fmt1(profile.height_cm)} cm ·{" "}
              {fmt1(profile.weight_kg)} kg
            </p>
          </div>
        </section>

        <section className="card px-5 py-1" aria-label="Cele dzienne">
          <dl className="divide-y divide-line">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
                <dt className="text-ink-2">{label}</dt>
                <dd className="tabular text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Link to="/profil/edycja" className="btn btn-tonal w-full">
          <Pencil size={18} aria-hidden="true" />
          Edytuj profil
        </Link>

        <ApiKeyCard userId={profile.id} />

        <section className="card grid gap-3 p-5" aria-label="Konto">
          <p className="text-sm text-ink-2">
            Zalogowano jako <span className="font-medium break-all text-ink">{email}</span>
          </p>
          <button type="button" className="btn btn-outline w-full" onClick={signOut}>
            <LogOut size={18} aria-hidden="true" />
            Wyloguj się
          </button>
        </section>

        <footer className="mt-2 flex items-center gap-3 px-1 text-xs text-ink-2">
          <Potato size={32} className="shrink-0" />
          Fitato to studencki projekt-parodia, niezwiązany z Fitatu®.
        </footer>
      </div>
    </>
  );
}

function ApiKeyCard({ userId }: { userId: string }) {
  const [saved, setSaved] = useState(() => getApiKey(userId));
  const [draft, setDraft] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  async function save(e: FormEvent) {
    e.preventDefault();
    const key = draft.trim();
    if (!key.startsWith("sk-ant-")) {
      setError("Klucz Claude zaczyna się od „sk-ant-”. Sprawdź, czy skopiowano go w całości.");
      return;
    }
    setError("");
    setChecking(true);
    const result = await import("../lib/ai").then(
      (ai) => ai.verifyApiKey(key),
      () => "unknown" as const,
    );
    setChecking(false);
    if (result === "invalid") {
      setError("Ten klucz nie działa. Sprawdź go w konsoli Anthropic.");
      return;
    }
    saveApiKey(userId, key);
    setSaved(key);
    setDraft("");
    toast.success(result === "ok" ? "Klucz działa i jest zapisany" : "Zapisano klucz, ale nie udało się go teraz sprawdzić");
  }

  return (
    <section aria-labelledby="klucz-api" className="card p-5">
      <h2 id="klucz-api" className="flex items-center gap-2 text-base font-bold">
        <KeyRound size={20} className="text-primary" aria-hidden="true" />
        Klucz API Claude
      </h2>
      <p className="mt-1.5 text-sm text-ink-2">
        Potrzebny do szacowania kalorii ze zdjęcia i opisu. Zostaje tylko w tej przeglądarce i znika po wylogowaniu.
      </p>

      {saved ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-surface py-1 pr-1 pl-4">
          <span className="font-mono text-sm">{maskApiKey(saved)}</span>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              removeApiKey(userId);
              setSaved(null);
              toast.success("Usunięto klucz z tej przeglądarki");
            }}
          >
            Usuń klucz
          </button>
        </div>
      ) : (
        <>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-ink-2 marker:text-ink-3">
            <li>
              Zaloguj się na{" "}
              <a
                href="https://platform.claude.com/settings/keys"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                platform.claude.com
              </a>{" "}
              (konto Anthropic).
            </li>
            <li>Doładuj środki w zakładce Billing.</li>
            <li>Utwórz klucz w API Keys i wklej go poniżej.</li>
          </ol>
          <form onSubmit={save} noValidate className="mt-4 grid gap-3">
            <Field
              label="Klucz API"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              invalid={Boolean(error)}
            />
            <FormError>{error}</FormError>
            <button type="submit" className="btn btn-primary w-full" disabled={checking || !draft.trim()}>
              {checking ? "Sprawdzam klucz…" : "Zapisz klucz"}
            </button>
          </form>
        </>
      )}
    </section>
  );
}

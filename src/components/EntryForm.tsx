import { useState, type FormEvent } from "react";
import { Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import { errorMessage } from "../lib/db";
import { fmt1, fmtInt, parseDecimal, parseEntry, type EntryFields, type EntryValues } from "../lib/forms";
import { MEALS } from "../lib/meals";
import type { MealId } from "../lib/types";
import { Field, FormError, SelectField } from "./ui";

export type EntryFormValues = EntryFields & { meal: MealId };

const CONFIDENCE = { low: "niska", medium: "średnia", high: "wysoka" } as const;

/** Liczba z pola do podglądu na żywo; błędne albo puste pole liczy się jako 0. */
const preview = (text: string) => {
  const n = parseDecimal(text);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** Formularz wpisu: wynik AI do poprawienia albo wpis ręczny; ten sam przy edycji. */
export function EntryForm({
  initial,
  ai,
  submitLabel,
  onSubmit,
  onDelete,
}: {
  initial: EntryFormValues;
  ai?: { confidence: keyof typeof CONFIDENCE; comment: string; onRetry: () => void };
  submitLabel: string;
  onSubmit: (values: EntryValues & { meal: MealId }) => Promise<void>;
  onDelete?: () => Promise<void>;
}) {
  const [fields, setFields] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const set = (key: keyof EntryFormValues) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  async function run(action: () => Promise<void>) {
    setError("");
    setBusy(true);
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = parseEntry(fields);
    if (!parsed.ok) return setError(parsed.error);
    void run(() => onSubmit({ ...parsed.value, meal: fields.meal }));
  }

  const kcal = preview(fields.kcal);
  const grams = { protein: preview(fields.protein), carbs: preview(fields.carbs), fat: preview(fields.fat) };
  const macroKcal = grams.protein * 4 + grams.carbs * 4 + grams.fat * 9;
  const pct = (g: number, perGram: number) => (macroKcal ? Math.round((g * perGram * 100) / macroKcal) : 0);
  const share = { protein: pct(grams.protein, 4), carbs: pct(grams.carbs, 4), fat: 0 };
  share.fat = macroKcal ? 100 - share.protein - share.carbs : 0;

  const stats = [
    { label: "kcal", value: fmtInt(kcal), color: "text-ink" },
    { label: "Białko (g)", value: fmt1(grams.protein), color: "text-protein-ink" },
    { label: "Węgle (g)", value: fmt1(grams.carbs), color: "text-carbs-ink" },
    { label: "Tłuszcz (g)", value: fmt1(grams.fat), color: "text-fat-ink" },
  ];

  return (
    <form onSubmit={submit} noValidate className="fade-in grid gap-4">
      <section aria-label="Podsumowanie wpisu" className="card p-4">
        <dl className="grid grid-cols-4 text-center">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-0.5">
              <dt className="text-xs text-ink-2">{s.label}</dt>
              <dd className={`tabular text-2xl font-medium ${s.color}`}>{s.value}</dd>
            </div>
          ))}
        </dl>
        {macroKcal > 0 && (
          <>
            <div className="mt-4 flex h-2 overflow-hidden rounded-full" aria-hidden="true">
              <span className="bg-protein" style={{ width: `${share.protein}%` }} />
              <span className="bg-carbs" style={{ width: `${share.carbs}%` }} />
              <span className="bg-fat" style={{ width: `${share.fat}%` }} />
            </div>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2">
              <span>
                <span className="mr-1.5 inline-block size-2 rounded-full bg-protein" aria-hidden="true" />
                Białko {share.protein}%
              </span>
              <span>
                <span className="mr-1.5 inline-block size-2 rounded-full bg-carbs" aria-hidden="true" />
                Węgle {share.carbs}%
              </span>
              <span>
                <span className="mr-1.5 inline-block size-2 rounded-full bg-fat" aria-hidden="true" />
                Tłuszcz {share.fat}%
              </span>
            </p>
          </>
        )}
      </section>

      {ai && (
        <section aria-label="Szacunek AI" className="rounded-3xl bg-tonal p-4 text-on-tonal">
          <p className="flex items-center gap-2 text-sm font-medium">
            <Sparkles size={18} aria-hidden="true" />
            Szacunek AI · pewność {CONFIDENCE[ai.confidence]}
          </p>
          {ai.comment && <p className="mt-2 text-sm leading-relaxed">{ai.comment}</p>}
          <p className="mt-2 text-sm">Popraw liczby, jeśli coś się nie zgadza.</p>
          <button type="button" className="btn btn-text -mb-2 -ml-3 mt-1 text-on-tonal" onClick={ai.onRetry}>
            <RotateCcw size={18} aria-hidden="true" />
            Oszacuj jeszcze raz
          </button>
        </section>
      )}

      <Field label="Nazwa" value={fields.name} onChange={set("name")} maxLength={120} autoComplete="off" />
      <Field
        label="Porcja (opcjonalnie)"
        value={fields.portion}
        onChange={set("portion")}
        maxLength={60}
        autoComplete="off"
      />
      <Field label="Kalorie" suffix="kcal" inputMode="decimal" value={fields.kcal} onChange={set("kcal")} />
      <div className="grid grid-cols-3 gap-2">
        <Field label="Białko" suffix="g" inputMode="decimal" value={fields.protein} onChange={set("protein")} />
        <Field label="Węgle" suffix="g" inputMode="decimal" value={fields.carbs} onChange={set("carbs")} />
        <Field label="Tłuszcz" suffix="g" inputMode="decimal" value={fields.fat} onChange={set("fat")} />
      </div>
      <SelectField label="Posiłek" value={fields.meal} onChange={set("meal")}>
        {MEALS.map((m) => (
          <option key={m.id} value={m.id}>
            {m.label}
          </option>
        ))}
      </SelectField>

      <FormError>{error}</FormError>

      <button type="submit" className="btn btn-primary w-full" disabled={busy}>
        {!onDelete && <Plus size={20} aria-hidden="true" />}
        {busy ? "Zapisuję…" : submitLabel}
      </button>

      {onDelete &&
        (confirmDelete ? (
          <div role="group" aria-label="Potwierdź usunięcie" className="flex items-center gap-2 rounded-2xl bg-error-soft py-1 pr-1 pl-4">
            <span className="flex-1 text-sm">Usunąć ten wpis?</span>
            <button type="button" className="btn btn-text" onClick={() => setConfirmDelete(false)} autoFocus>
              Anuluj
            </button>
            <button type="button" className="btn btn-danger font-bold" disabled={busy} onClick={() => void run(onDelete)}>
              Usuń
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-danger" onClick={() => setConfirmDelete(true)}>
            <Trash2 size={18} aria-hidden="true" />
            Usuń wpis
          </button>
        ))}
    </form>
  );
}

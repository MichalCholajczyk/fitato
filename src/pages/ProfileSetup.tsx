import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Calculator } from "lucide-react";
import { Potato } from "../components/Potato";
import { Choice, Field, FormError, Screen, SelectField, TopBar, useBack } from "../components/ui";
import { todayISO } from "../lib/dates";
import { errorMessage, saveProfile } from "../lib/db";
import { fmtInt, parseBody, parseTargets, toField, type BodyFields, type TargetFields } from "../lib/forms";
import { ACTIVITY_LEVELS, GOALS, calcTargets, type Totals } from "../lib/nutrition";
import { signOut } from "../lib/session";
import type { Profile, Sex } from "../lib/types";

const SEXES: { id: Sex; label: string }[] = [
  { id: "female", label: "Kobieta" },
  { id: "male", label: "Mężczyzna" },
];

const targetFields = (t: Totals): TargetFields => ({
  kcal: String(t.kcal),
  protein: String(t.protein),
  carbs: String(t.carbs),
  fat: String(t.fat),
});

/** Ankieta startowa (gdy nie ma profilu) i edycja profilu: te same pola, przy edycji także cele dzienne. */
export function ProfileSetup({
  userId,
  profile,
  onSaved,
}: {
  userId: string;
  profile: Profile | null;
  onSaved: (profile: Profile) => void;
}) {
  const editing = profile !== null;
  const today = todayISO();
  const back = useBack("/profil");

  const [name, setName] = useState(profile?.display_name ?? "");
  const [body, setBody] = useState<BodyFields>(
    profile
      ? {
          sex: profile.sex,
          birthDate: profile.birth_date,
          height: toField(profile.height_cm),
          weight: toField(profile.weight_kg),
          activityLevel: profile.activity_level,
          goal: profile.goal,
        }
      : { sex: "", birthDate: "", height: "", weight: "", activityLevel: 2, goal: "" },
  );
  const [targets, setTargets] = useState<TargetFields>(
    profile
      ? targetFields({
          kcal: profile.kcal_target,
          protein: profile.protein_g_target,
          carbs: profile.carbs_g_target,
          fat: profile.fat_g_target,
        })
      : { kcal: "", protein: "", carbs: "", fat: "" },
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const setBodyField = (key: "birthDate" | "height" | "weight") => (e: { target: { value: string } }) =>
    setBody((b) => ({ ...b, [key]: e.target.value }));
  const setTarget = (key: keyof TargetFields) => (e: { target: { value: string } }) =>
    setTargets((t) => ({ ...t, [key]: e.target.value }));

  function recalculate() {
    const parsed = parseBody(body, today);
    if (!parsed.ok) return setError(parsed.error);
    setError("");
    setTargets(targetFields(calcTargets(parsed.value, today)));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const displayName = name.trim();
    if (!displayName) return setError("Wpisz imię.");
    const parsedBody = parseBody(body, today);
    if (!parsedBody.ok) return setError(parsedBody.error);
    const parsedTargets = editing ? parseTargets(targets) : { ok: true as const, value: calcTargets(parsedBody.value, today) };
    if (!parsedTargets.ok) return setError(parsedTargets.error);

    const b = parsedBody.value;
    const t = parsedTargets.value;
    setError("");
    setBusy(true);
    try {
      const saved = await saveProfile(userId, {
        display_name: displayName,
        sex: b.sex,
        birth_date: b.birthDate,
        height_cm: b.heightCm,
        weight_kg: b.weightKg,
        activity_level: b.activityLevel,
        goal: b.goal,
        kcal_target: t.kcal,
        protein_g_target: t.protein,
        carbs_g_target: t.carbs,
        fat_g_target: t.fat,
      });
      onSaved(saved);
      if (editing) {
        toast.success("Zapisano profil");
        back();
      } else {
        toast.success(`Gotowe! Twój cel to ${fmtInt(t.kcal)} kcal dziennie.`);
      }
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <Screen>
      {editing ? (
        <TopBar title="Edytuj profil" onBack={back} />
      ) : (
        <header className="pt-safe pb-5">
          <Potato size={56} className="mt-8" />
          <h1 className="mt-3 text-[28px] leading-9 font-bold tracking-tight">Cześć!</h1>
          <p className="mt-1 text-ink-2">Kilka pytań, żeby policzyć Twoje dzienne zapotrzebowanie.</p>
        </header>
      )}

      <form onSubmit={submit} noValidate className="grid gap-3">
        <Field label="Imię" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" />
        <Choice
          legend="Płeć"
          name="plec"
          variant="segmented"
          options={SEXES}
          value={body.sex}
          onChange={(sex) => setBody((b) => ({ ...b, sex }))}
        />
        <Field
          label="Data urodzenia"
          type="date"
          min="1900-01-01"
          max={today}
          value={body.birthDate}
          onChange={setBodyField("birthDate")}
        />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Wzrost" suffix="cm" inputMode="decimal" value={body.height} onChange={setBodyField("height")} />
          <Field label="Waga" suffix="kg" inputMode="decimal" value={body.weight} onChange={setBodyField("weight")} />
        </div>
        <SelectField
          label="Aktywność"
          value={body.activityLevel}
          onChange={(e) => setBody((b) => ({ ...b, activityLevel: Number(e.target.value) }))}
        >
          {ACTIVITY_LEVELS.map((a) => (
            <option key={a.level} value={a.level}>
              {a.label}
            </option>
          ))}
        </SelectField>
        <div className="mt-3">
          <Choice
            legend="Twój cel"
            name="cel"
            variant="chips"
            options={GOALS}
            value={body.goal}
            onChange={(goal) => setBody((b) => ({ ...b, goal }))}
          />
        </div>

        {editing && (
          <fieldset className="mt-5 grid gap-3">
            <legend className="mb-1 text-base font-medium">Cele dzienne</legend>
            <p className="-mt-1 text-sm text-ink-2">
              Wyliczone wzorem Mifflina-St Jeora. Możesz je zmienić ręcznie albo przeliczyć po zmianie danych.
            </p>
            <Field label="Kalorie" suffix="kcal" inputMode="numeric" value={targets.kcal} onChange={setTarget("kcal")} />
            <div className="grid grid-cols-3 gap-2">
              <Field label="Białko" suffix="g" inputMode="numeric" value={targets.protein} onChange={setTarget("protein")} />
              <Field label="Węgle" suffix="g" inputMode="numeric" value={targets.carbs} onChange={setTarget("carbs")} />
              <Field label="Tłuszcz" suffix="g" inputMode="numeric" value={targets.fat} onChange={setTarget("fat")} />
            </div>
            <button type="button" className="btn btn-outline" onClick={recalculate}>
              <Calculator size={18} aria-hidden="true" />
              Przelicz z moich danych
            </button>
          </fieldset>
        )}

        <div className="mt-4 grid gap-3">
          <FormError>{error}</FormError>
          <button type="submit" className="btn btn-primary w-full" disabled={busy}>
            {busy ? "Zapisuję…" : editing ? "Zapisz" : "Zaczynamy"}
          </button>
          {!editing && (
            <button type="button" className="btn btn-text mx-auto" onClick={signOut}>
              Wyloguj się
            </button>
          )}
        </div>
      </form>
    </Screen>
  );
}

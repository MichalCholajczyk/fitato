import type { Goal, Sex } from "./types";

export const ACTIVITY_LEVELS = [
  { level: 1, pal: 1.2, label: "Siedzący tryb życia", hint: "Praca przy biurku, brak ćwiczeń" },
  { level: 2, pal: 1.375, label: "Lekka aktywność", hint: "Ćwiczenia 1–3 razy w tygodniu" },
  { level: 3, pal: 1.55, label: "Umiarkowana aktywność", hint: "Ćwiczenia 3–5 razy w tygodniu" },
  { level: 4, pal: 1.725, label: "Duża aktywność", hint: "Ćwiczenia 6–7 razy w tygodniu" },
  { level: 5, pal: 1.9, label: "Bardzo duża aktywność", hint: "Praca fizyczna i treningi" },
] as const;

export const GOALS: { id: Goal; label: string; kcalDelta: number }[] = [
  { id: "lose", label: "Schudnąć", kcalDelta: -500 },
  { id: "maintain", label: "Utrzymać wagę", kcalDelta: 0 },
  { id: "gain", label: "Przytyć", kcalDelta: 300 },
];

export const MIN_KCAL = 1200;

export interface BodyData {
  sex: Sex;
  birthDate: string;
  heightCm: number;
  weightKg: number;
  activityLevel: number;
  goal: Goal;
}

export interface Totals {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

/** Pełne lata na dzień `today` (obie daty w formacie YYYY-MM-DD). */
export function ageOn(birthDate: string, today: string): number {
  const [by, bm, bd] = birthDate.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - by - (tm < bm || (tm === bm && td < bd) ? 1 : 0);
}

/** Domyślny podział: 25% białko, 30% tłuszcze, 45% węglowodany. */
export function macrosFor(kcal: number): Omit<Totals, "kcal"> {
  return {
    protein: Math.round((kcal * 0.25) / 4),
    fat: Math.round((kcal * 0.3) / 9),
    carbs: Math.round((kcal * 0.45) / 4),
  };
}

/** Cel dzienny: Mifflin-St Jeor × PAL + korekta celu, nie mniej niż 1200 kcal, co 10 kcal. */
export function calcTargets(body: BodyData, today: string): Totals {
  const age = ageOn(body.birthDate, today);
  const bmr = 10 * body.weightKg + 6.25 * body.heightCm - 5 * age + (body.sex === "male" ? 5 : -161);
  const pal = ACTIVITY_LEVELS[body.activityLevel - 1].pal;
  const delta = GOALS.find((g) => g.id === body.goal)?.kcalDelta ?? 0;
  const kcal = Math.max(MIN_KCAL, Math.round((bmr * pal + delta) / 10) * 10);
  return { kcal, ...macrosFor(kcal) };
}

export function sumEntries(
  entries: { kcal: number; protein_g: number; fat_g: number; carbs_g: number }[],
): Totals {
  return entries.reduce(
    (t, e) => ({
      kcal: t.kcal + e.kcal,
      protein: t.protein + e.protein_g,
      fat: t.fat + e.fat_g,
      carbs: t.carbs + e.carbs_g,
    }),
    { kcal: 0, protein: 0, fat: 0, carbs: 0 },
  );
}

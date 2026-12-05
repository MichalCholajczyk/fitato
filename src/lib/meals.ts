import type { MealId } from "./types";

export const MEALS: { id: MealId; label: string }[] = [
  { id: "breakfast", label: "Śniadanie" },
  { id: "second_breakfast", label: "Drugie śniadanie" },
  { id: "lunch", label: "Obiad" },
  { id: "snack", label: "Podwieczorek" },
  { id: "dinner", label: "Kolacja" },
];

export function mealLabel(id: MealId): string {
  return MEALS.find((m) => m.id === id)?.label ?? id;
}

/** Posiłek podpowiadany przy szybkim dodawaniu, według godziny. */
export function mealForTime(d: Date): MealId {
  const minutes = d.getHours() * 60 + d.getMinutes();
  if (minutes < 10 * 60) return "breakfast";
  if (minutes < 12 * 60) return "second_breakfast";
  if (minutes < 15 * 60 + 30) return "lunch";
  if (minutes < 18 * 60) return "snack";
  return "dinner";
}

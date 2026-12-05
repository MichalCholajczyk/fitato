export type Sex = "female" | "male";
export type Goal = "lose" | "maintain" | "gain";
export type MealId = "breakfast" | "second_breakfast" | "lunch" | "snack" | "dinner";
export type EntrySource = "ai_photo" | "ai_text" | "manual";

export interface Profile {
  id: string;
  display_name: string | null;
  sex: Sex;
  birth_date: string;
  height_cm: number;
  weight_kg: number;
  activity_level: number;
  goal: Goal;
  kcal_target: number;
  protein_g_target: number;
  fat_g_target: number;
  carbs_g_target: number;
}

export interface FoodEntry {
  id: string;
  eaten_on: string;
  meal: MealId;
  name: string;
  portion: string | null;
  kcal: number;
  protein_g: number;
  fat_g: number;
  carbs_g: number;
  source: EntrySource;
  created_at: string;
}

export type ProfileInput = Omit<Profile, "id">;
export type EntryInput = Omit<FoodEntry, "id" | "created_at">;

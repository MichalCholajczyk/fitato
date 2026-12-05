import { supabase } from "./supabase";
import type { EntryInput, FoodEntry, Profile, ProfileInput } from "./types";

// Zapytania filtrują po użytkowniku jawnie, choć RLS i tak to wymusza: dzięki temu baza używa indeksu.

export async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (error) throw error;
  return data as Profile | null;
}

export async function saveProfile(userId: string, input: ProfileInput): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .upsert({ id: userId, ...input })
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

export async function fetchEntries(userId: string, day: string): Promise<FoodEntry[]> {
  const { data, error } = await supabase
    .from("food_entries")
    .select("*")
    .eq("user_id", userId)
    .eq("eaten_on", day)
    .order("created_at");
  if (error) throw error;
  return data as FoodEntry[];
}

export async function fetchEntry(id: string): Promise<FoodEntry | null> {
  const { data, error } = await supabase.from("food_entries").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as FoodEntry | null;
}

export async function addEntry(input: EntryInput): Promise<FoodEntry> {
  const { data, error } = await supabase.from("food_entries").insert(input).select().single();
  if (error) throw error;
  return data as FoodEntry;
}

export async function updateEntry(id: string, input: EntryInput): Promise<FoodEntry> {
  const { data, error } = await supabase.from("food_entries").update(input).eq("id", id).select().single();
  if (error) throw error;
  return data as FoodEntry;
}

export async function deleteEntry(id: string): Promise<void> {
  const { error } = await supabase.from("food_entries").delete().eq("id", id);
  if (error) throw error;
}

/** Komunikat dla użytkownika z błędu Supabase, sieci lub kodu. */
export function errorMessage(err: unknown): string {
  if (err && typeof err === "object" && "message" in err && typeof err.message === "string") {
    if (/failed to fetch|network/i.test(err.message)) return "Brak połączenia. Sprawdź internet i spróbuj ponownie.";
    return err.message;
  }
  return "Coś poszło nie tak. Spróbuj ponownie.";
}

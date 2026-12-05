import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const supabaseConfigured = Boolean(url && anonKey);

// Klucz publishable jest bezpieczny w przeglądarce: dostęp do danych ograniczają reguły RLS w bazie.
export const supabase = createClient(url ?? "http://localhost", anonKey ?? "brak-klucza");

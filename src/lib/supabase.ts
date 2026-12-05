import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabaseConfigured = Boolean(url && anonKey);

// Publiczny klucz anon jest bezpieczny w przeglądarce: dostęp do danych ograniczają reguły RLS w bazie.
export const supabase = createClient(url ?? "http://localhost", anonKey ?? "brak-klucza");

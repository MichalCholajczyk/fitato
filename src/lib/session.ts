import { toast } from "sonner";
import { clearAllApiKeys } from "./apiKey";
import { supabase } from "./supabase";

/** Wylogowanie: najpierw kasuje klucze API z tej przeglądarki (wspólne komputery), potem sesję. */
export async function signOut(): Promise<void> {
  clearAllApiKeys();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) toast.error("Nie udało się wylogować. Sprawdź internet i spróbuj ponownie.");
}

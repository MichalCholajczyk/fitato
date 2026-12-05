import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import type { AuthError } from "@supabase/supabase-js";
import { Potato } from "../components/Potato";
import { Field, FormError } from "../components/ui";
import { errorMessage } from "../lib/db";
import { supabase, supabaseConfigured } from "../lib/supabase";

function authMessage(err: AuthError): string {
  switch (err.code) {
    case "invalid_credentials":
      return "Nieprawidłowy e-mail lub hasło.";
    case "user_already_exists":
    case "email_exists":
      return "Konto z tym adresem już istnieje. Zaloguj się.";
    case "weak_password":
      return "Hasło jest za słabe. Użyj co najmniej 8 znaków.";
    case "email_address_invalid":
      return "Ten adres e-mail nie jest akceptowany.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "Za dużo prób naraz. Odczekaj chwilę i spróbuj ponownie.";
  }
  return errorMessage(err);
}

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const register = mode === "register";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const address = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(address)) return setError("Podaj poprawny adres e-mail.");
    if (register && password.length < 8) return setError("Hasło musi mieć co najmniej 8 znaków.");
    if (!password) return setError("Wpisz hasło.");
    setError("");
    setBusy(true);
    const { data, error } = register
      ? await supabase.auth.signUp({ email: address, password })
      : await supabase.auth.signInWithPassword({ email: address, password });
    // Po udanym logowaniu App sam przełącza ekran (onAuthStateChange), więc tu obsługujemy tylko porażki.
    if (error) {
      setError(authMessage(error));
      setBusy(false);
    } else if (!data.session) {
      setError("Konto utworzone, ale Supabase wymaga potwierdzenia maila. Wyłącz to w ustawieniach Auth.");
      setBusy(false);
    }
  }

  return (
    <main className="pt-safe pb-safe mx-auto grid min-h-dvh max-w-sm content-center gap-6 px-4 py-10">
      <div className="text-center">
        <Potato size={96} className="mx-auto" />
        <h1 className="mt-2 text-[34px] leading-tight font-bold tracking-tight">
          Fitat<span className="text-primary">o</span>
        </h1>
        <p className="mt-1 text-ink-2">Licznik kalorii, który zamiast szukać produktów, patrzy na talerz.</p>
      </div>

      <form onSubmit={submit} noValidate className="card grid gap-3 p-5">
        <h2 className="mb-1 text-lg font-bold">{register ? "Załóż konto" : "Zaloguj się"}</h2>
        {!supabaseConfigured && (
          <FormError>Brak konfiguracji Supabase: uzupełnij plik .env (NEXT_PUBLIC_SUPABASE_URL i NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).</FormError>
        )}
        <Field
          label="E-mail"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          label={register ? "Hasło (min. 8 znaków)" : "Hasło"}
          type="password"
          autoComplete={register ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <FormError>{error}</FormError>
        <button type="submit" className="btn btn-primary mt-1 w-full" disabled={busy}>
          {busy ? "Chwileczkę…" : register ? "Załóż konto" : "Zaloguj się"}
        </button>
      </form>

      <p className="text-center text-sm text-ink-2">
        {register ? "Masz już konto?" : "Nie masz konta?"}{" "}
        <Link
          to={register ? "/" : "/rejestracja"}
          className="inline-block py-2 font-medium text-primary underline underline-offset-4"
        >
          {register ? "Zaloguj się" : "Załóż konto"}
        </Link>
      </p>
      <p className="text-center text-xs text-ink-2">Fitato to studencki projekt-parodia, niezwiązany z Fitatu®.</p>
    </main>
  );
}

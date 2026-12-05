import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router";
import type { Session } from "@supabase/supabase-js";
import { AppShell } from "./components/AppShell";
import { Potato } from "./components/Potato";
import { errorMessage, fetchProfile } from "./lib/db";
import { signOut } from "./lib/session";
import { supabase } from "./lib/supabase";
import type { Profile } from "./lib/types";
import { AddFood } from "./pages/AddFood";
import { AuthPage } from "./pages/AuthPage";
import { Diary } from "./pages/Diary";
import { EditEntry } from "./pages/EditEntry";
import { ProfilePage } from "./pages/Profile";
import { ProfileSetup } from "./pages/ProfileSetup";

export default function App() {
  // undefined = jeszcze nie wiadomo (wczytywanie), null = brak.
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [profileError, setProfileError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const userId = session?.user.id;

  useEffect(() => {
    // Pierwsze zdarzenie (INITIAL_SESSION) przychodzi od razu, więc nie trzeba osobno pytać o sesję.
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setProfile(undefined);
    setProfileError("");
    if (!userId) return;
    let active = true;
    fetchProfile(userId).then(
      (p) => active && setProfile(p),
      (err) => active && setProfileError(errorMessage(err)),
    );
    return () => {
      active = false;
    };
  }, [userId, attempt]);

  // Nowy ekran zaczyna się od góry; przy „wstecz” przeglądarka sama przywraca przewinięcie.
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  if (session === undefined) return <Splash />;

  if (!session) {
    return (
      <Routes>
        <Route path="/rejestracja" element={<AuthPage mode="register" />} />
        <Route path="*" element={<AuthPage mode="login" />} />
      </Routes>
    );
  }

  if (profileError) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-sm content-center justify-items-center gap-4 px-6 text-center">
        <Potato size={80} />
        <p role="alert">Nie udało się wczytać profilu. {profileError}</p>
        <button type="button" className="btn btn-primary" onClick={() => setAttempt((n) => n + 1)}>
          Spróbuj ponownie
        </button>
        <button type="button" className="btn btn-text" onClick={signOut}>
          Wyloguj się
        </button>
      </main>
    );
  }

  if (profile === undefined) return <Splash />;

  if (profile === null) return <ProfileSetup userId={session.user.id} profile={null} onSaved={setProfile} />;

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Diary profile={profile} />} />
        <Route path="profil" element={<ProfilePage profile={profile} email={session.user.email ?? ""} />} />
      </Route>
      <Route path="profil/edycja" element={<ProfileSetup userId={profile.id} profile={profile} onSaved={setProfile} />} />
      <Route path="dodaj" element={<AddFood userId={profile.id} />} />
      <Route path="wpis/:id" element={<EditEntry />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Splash() {
  return (
    <div className="grid min-h-dvh place-items-center" aria-busy="true">
      <Potato size={72} className="wobble" />
      <span className="sr-only">Wczytywanie…</span>
    </div>
  );
}

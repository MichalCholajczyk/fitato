<img src="public/favicon.svg" width="72" alt="" align="right">

# Fitato

Studencka podróbka licznika kalorii Fitatu, zrobiona na przedmiot „wdrożenie aplikacji”. Zamiast szukać produktów w bazie robisz zdjęcie talerza albo opisujesz posiłek, a kalorie i makroskładniki szacuje AI (Claude). Szacunek zawsze można poprawić przed zapisem, a bez AI działa zwykły wpis ręczny.

**Strona:** https://fitato-sigma.vercel.app

> Fitato to studencki projekt-parodia, niezwiązany z Fitatu®.

## Co umie

- Konto (e-mail i hasło), ankieta startowa i dzienny cel kcal z makroskładnikami (wzór Mifflina-St Jeora × poziom aktywności).
- Dziennik dnia: pięć posiłków, pierścień „kcal zostało”, paski białka, węglowodanów i tłuszczu, przełączanie dni.
- Dodawanie jedzenia: zdjęcie i/lub opis → szacunek AI do poprawienia albo wpis ręczny. Edycja i usuwanie wpisów.
- Profil: dane, cele dzienne i własny klucz API Claude.

## Jak to działa

```
 Przeglądarka (React, hostowany na Vercel)
   │                         │
   │ supabase-js             │ zdjęcie + opis, klucz użytkownika
   ▼                         ▼
 Supabase                  API Claude (Anthropic)
 • logowanie (Auth)         • model claude-opus-5-5
 • baza Postgres            • odpowiedź w stałym formacie JSON
   z regułami dostępu (RLS)
```

- Nie ma własnego serwera. „Backendem” jest Supabase: logowanie i tabele z regułami RLS, dzięki którym każdy czyta i zmienia tylko własne dane.
- Każdy użytkownik wkleja w profilu własny klucz API Claude. Klucz zostaje tylko w tej przeglądarce (`localStorage`) i znika po wylogowaniu. Nie trafia do Supabase ani do repozytorium.
- Zdjęcia nie są nigdzie zapisywane: przeglądarka je zmniejsza i wysyła tylko do Claude.

Technologie: Vite, React 19, TypeScript, Tailwind CSS 4, React Router, `@supabase/supabase-js`, `@anthropic-ai/sdk`, Vitest. Hosting na Vercel, baza i logowanie w Supabase.

## Uruchomienie lokalne

Wymagania: Node.js 26 (ta sama wersja co w CI) i npm.

1. `npm ci`
2. Skopiuj `.env.example` jako `.env` i wpisz adres oraz klucz projektu Supabase (patrz niżej).
3. `npm run dev` i otwórz http://localhost:5173

| Polecenie | Co robi |
|---|---|
| `npm run dev` | serwer deweloperski |
| `npm test` | testy jednostkowe (Vitest) |
| `npm run typecheck` | sprawdzenie typów |
| `npm run build` | build produkcyjny do `dist/` |

Lokalna wersja i produkcja korzystają z tej samej bazy Supabase. To świadome uproszczenie.

## Zmienne środowiskowe

| Zmienna | Skąd wziąć | Gdzie ustawić |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | panel Supabase → przycisk **Connect** (albo Project Settings → API Keys): Project URL | lokalnie w `.env`; na produkcji ustawia ją integracja Supabase w Vercelu |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | to samo miejsce: klucz **publishable** (`sb_publishable_…`) | jak wyżej |

Nazwy pochodzą z integracji Supabase ↔ Vercel. Projekt Vercel jest połączony z projektem Supabase, a integracja sama dodaje te zmienne do Vercela i je aktualizuje, np. po wymianie kluczy. Są typu Config, więc `vercel pull` w CI może je odczytać. Integracja dodaje też zmienne tajne typu Secret (`SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_SECRET_KEY`, `POSTGRES_PASSWORD` i inne). Aplikacja ich nie używa, a `envPrefix: "NEXT_PUBLIC_"` w `vite.config.ts` przepuszcza do kodu w przeglądarce wyłącznie zmienne z tym przedrostkiem. Dlatego nigdy nie nadawaj go niczemu tajnemu.

Obie wartości są publiczne z założenia, bo trafiają do kodu w przeglądarce. Dane chronią reguły RLS w bazie. Nigdy nie wpisuj do `.env` klucza `service_role` ani `sb_secret_…`. Plik `.env` jest w `.gitignore`.

Vite wpisuje te zmienne do kodu podczas buildu, więc po ich zmianie w Vercelu trzeba ponownie uruchomić wdrożenie.

## Baza danych (Supabase)

Jednorazowo, w panelu Supabase:

1. Utwórz projekt `fitato` w regionie UE (Frankfurt) i zapisz hasło bazy.
2. Authentication → Sign In / Providers → **Email**: logowanie mailem włączone, **Confirm email** wyłączone.
3. Authentication → URL Configuration: **Site URL** ustaw na adres produkcyjny z Vercela.

Schemat bazy powstaje tylko z plików w `supabase/migrations/`. Na projekt w chmurze wysyła go Supabase CLI v3, z folderu projektu:

```bash
npx supabase@3 login                       # raz: logowanie w przeglądarce
npx supabase@3 link --project-ref ooucrzhiphgmfrijwsnr   # raz: identyfikator z adresu panelu; może zapytać o hasło bazy
npx supabase@3 db push --remote            # wysyła nowe migracje, potwierdź „y”
```

`--remote` jest konieczne: bez niego CLI v3 celuje w lokalną bazę. Podgląd bez zmian: `npx supabase@3 db push --remote --dry-run`. Nową migrację wysyłamy przed pushem kodu, który jej potrzebuje.

## Wdrożenie (CI/CD)

Potok to jeden plik: `.github/workflows/ci-cd.yml`.

```
push albo pull request ─► „Typy, testy i build”: npm ci, typecheck, test, build
                                │ tylko push na main i tylko gdy przeszedł
                                ▼
                         „Wdrożenie na Vercel (produkcja)”:
                         vercel pull → vercel build --prod → vercel deploy --prebuilt --prod
```

- Zmiana, która nie przechodzi testów, nie trafia na stronę.
- Repozytorium jest podłączone do projektu Vercel, ale `vercel.json` wyłącza wdrożenia z Gita (`"git": { "deploymentEnabled": false }`), więc strona zmienia się tylko przez ten potok.
- Historia: zakładka **Actions** na GitHubie (który commit, kto, kiedy, wynik testów), środowisko **produkcja** w repozytorium (adres każdego wdrożenia) i lista Deployments w panelu Vercel.

Jednorazowa konfiguracja (robi ją właściciel kont):

1. Konto Vercel (logowanie przez GitHub) i projekt `fitato` zaimportowany z tego repozytorium, z wykrytymi ustawieniami Vite.
2. Integracja Supabase w Vercelu, połączona z projektem Supabase. Dodaje zmienne środowiskowe (patrz wyżej), więc nie wpisuje się ich ręcznie.
3. `VERCEL_ORG_ID` i `VERCEL_PROJECT_ID` są wpisane w `ci-cd.yml`. To identyfikatory, nie sekrety. Lokalnie zapisuje je `npx vercel@68 link` w `.vercel/project.json` (folder jest w `.gitignore`).
4. Token: vercel.com → Account Settings → Tokens → Create.
5. GitHub: repozytorium → Settings → Secrets and variables → Actions → **New repository secret** `VERCEL_TOKEN` z tokenem z punktu 4. To jedyny sekret potoku.
6. Push na `main`. Jeśli ostatni przebieg padł na wdrożeniu, bo sekretu jeszcze nie było: Actions → ten przebieg → **Re-run failed jobs**. Adres strony pojawi się w podsumowaniu przebiegu.

### Nagłówki bezpieczeństwa

`vercel.json` ustawia Content-Security-Policy:

- Skrypty tylko z tej strony.
- Style z tej strony i inline. Biblioteka powiadomień wstrzykuje własne style, a część komponentów ma atrybut `style`.
- Obrazy z tej strony i z `blob:` (podgląd zdjęcia), fonty z tej strony i z `data:`.
- Połączenia tylko do projektu Supabase (`https://ooucrzhiphgmfrijwsnr.supabase.co`) i do `https://api.anthropic.com`.
- Zakaz osadzania strony w ramkach.

Po przejściu na inny projekt Supabase trzeba tu podmienić adres. Wszystkie przekierowania prowadzą do `index.html`, bo nawigacją zajmuje się React Router.

## Klucz API Claude

Każdy użytkownik używa własnego klucza:

1. Zaloguj się na [platform.claude.com](https://platform.claude.com).
2. Doładuj środki w zakładce Billing.
3. Utwórz klucz w API Keys i wklej go w aplikacji: Profil → Klucz API Claude.

Aplikacja sprawdza klucz przy zapisie. Klucz zostaje tylko w tej przeglądarce i jest usuwany przy wylogowaniu. Bez klucza przyciski AI są wyłączone, a wpis ręczny działa.

## Przed prezentacją

Darmowy projekt Supabase usypia się po tygodniu bez ruchu. Dzień wcześniej otwórz aplikację albo panel Supabase. Jeśli projekt jest wstrzymany, kliknij w panelu **Restore project** (wznawianie trwa kilka minut).

## Test ręczny po każdym wdrożeniu

- [ ] Rejestracja nowego konta i ankieta startowa, widać wyliczony cel.
- [ ] Wpis ręczny.
- [ ] Wpis z AI ze zdjęcia i z samego opisu, z poprawieniem wyniku przed zapisem.
- [ ] Edycja i usunięcie wpisu.
- [ ] Zmiana dnia: strzałki, pasek tygodnia, kalendarz, „Dziś”.
- [ ] Wylogowanie usuwa klucz API (po ponownym zalogowaniu pole klucza jest puste).
- [ ] Drugie konto nie widzi wpisów pierwszego (RLS).
- [ ] Telefon i komputer.

## Struktura repozytorium

```
src/
  pages/              ekrany: Dziennik, Dodaj, Edycja wpisu, Profil, Ankieta, Logowanie
  components/         nawigacja, pola formularzy, formularz wpisu, ziemniak
  lib/                Supabase, AI, cel kaloryczny, daty, walidacja (z testami)
supabase/migrations/  schemat bazy i reguły RLS
docs/                 dokument projektu
.github/workflows/    potok CI/CD
vercel.json           przekierowania SPA i nagłówki bezpieczeństwa
PRODUCT.md            produkt w skrócie
DESIGN.md             system wyglądu
```

---

Fitato to studencki projekt-parodia, niezwiązany z Fitatu®.

# Fitato — dokument projektu (MVP)

Data: 2026-12-05 · Status: do akceptacji zespołu

## 1. Cel i kontekst

Fitato to studencka podróbka aplikacji Fitatu do liczenia kalorii. Powstaje jako projekt zespołowy na przedmiot „wdrożenie aplikacji”.

Prowadzący ocenia przede wszystkim **przebieg wdrożenia i podział odpowiedzialności**, a nie bogactwo funkcji. Dlatego aplikacja ma być prosta i działająca, a całość łatwa do opowiedzenia przez jedną osobę, która prezentuje projekt. Podział ról w zespole istnieje tylko na papierze, więc kod nie musi być dzielony pod konkretne osoby.

Nazwa „Fitato” ma od razu kojarzyć się z oryginałem: wygląda jak literówka w „Fitatu”, a ziemniak (ang. *potato*) jest maskotką i logo.

Największą wartością Fitatu jest baza polskich produktów, której nie da się skopiować. Fitato zastępuje ją sztuczną inteligencją: użytkownik robi zdjęcie posiłku (i opcjonalnie dopisuje krótki opis), a model Claude szacuje kalorie i makroskładniki. Koszt AI ponosi każdy użytkownik sam, bo wkleja w profilu własny klucz API.

## 2. Cele, nie-cele, anty-cele

**Cele MVP**
- Działająca, publicznie dostępna strona, która poprawnie skaluje się na telefon, tablet i komputer.
- Konto użytkownika, profil z celem kalorycznym, dziennik posiłków, dodawanie jedzenia przez AI (zdjęcie i/lub opis) albo ręcznie, podsumowanie dnia.
- Czytelny, powtarzalny proces wdrożenia: publiczne repozytorium, potok, który najpierw uruchamia testy, a dopiero po ich przejściu wdraża stronę, schemat bazy w plikach, README.
- Fundament, na którym łatwo dobudować kolejne funkcje (patrz etap 2).

**Nie-cele (świadomie poza MVP)**
- Skaner kodów kreskowych i baza produktów.
- Przepisy, jadłospisy, lista zakupów, nawyki, post przerywany.
- Integracje z Google Fit, Apple Health i zegarkami, powiadomienia.
- PWA, praca offline, aplikacje mobilne w sklepach.
- Płatności i wersja Premium, funkcje społecznościowe, panel administratora.
- Mikroskładniki (witaminy, minerały), własne nazwy i liczba posiłków, kopiowanie posiłków i dni.
- Reset hasła mailem i potwierdzanie konta mailem (patrz ograniczenia).
- Wybór modelu AI przez użytkownika, inni dostawcy AI niż Claude.
- Wersje językowe inne niż polska.

**Anty-cele (to byłaby porażka, nawet gdyby działało)**
- Architektura, której osoba prezentująca nie umie wytłumaczyć: własny serwer, mikroserwisy, Docker, Kubernetes.
- Przechowywanie cudzych kluczy API na serwerze lub w bazie.
- Kopiowanie logo, kolorów lub zrzutów ekranu Fitatu 1:1. To parodia, nie podróbka udająca oryginał.
- Jakiekolwiek płatne usługi po stronie zespołu. Jedyny koszt to użycie AI na kluczu danego użytkownika.
- Udawana precyzja: wyniki AI to szacunek, zawsze do poprawienia przed zapisem.

## 3. Ograniczenia

- **Darmowe plany.** Supabase Free: 500 MB bazy, 2 aktywne projekty, a projekt jest usypiany po tygodniu bez ruchu (przed prezentacją trzeba go „obudzić”). Vercel Hobby: tylko do użytku niekomercyjnego, co pasuje do projektu studenckiego.
- **Maile z Supabase.** Wbudowany serwer pocztowy wysyła maile tylko do członków zespołu w Supabase i najwyżej 2 na godzinę. Dlatego potwierdzanie konta mailem jest wyłączone, a resetu hasła w MVP nie ma.
- **Brak Dockera na komputerze dewelopera.** Nie uruchamiamy lokalnej kopii Supabase. Pracujemy na jednym projekcie Supabase w chmurze, a zmiany schematu bazy trafiają tam z plików migracji.
- **Klucz API Claude u użytkownika.** Każdy, kto chce używać AI, potrzebuje konta Anthropic z doładowanymi środkami. Bez klucza aplikacja działa, ale tylko z ręcznym wpisywaniem.
- **Wywołania AI z przeglądarki.** API Claude przyjmuje zapytania z przeglądarki tylko z nagłówkiem `anthropic-dangerous-direct-browser-access: true`. Oficjalne SDK włącza go opcją `dangerouslyAllowBrowser: true` (do potwierdzenia w dokumentacji SDK przy budowie).
- **Język:** interfejs wyłącznie po polsku.
- **Repozytorium jest publiczne** (https://github.com/MichalCholajczyk/fitato), więc w kodzie nie może być żadnych sekretów.
- **Ścieżka projektu** zawiera spację i polskie znaki (`podróba fitatu`). Jeśli któreś narzędzie się na tym wyłoży, zmieniamy nazwę folderu na `fitato`.

## 4. Rozważane podejścia

Główna decyzja dotyczyła tego, gdzie trzymać klucz API użytkownika.

| | A. Klucz tylko w przeglądarce | B. Klucz w bazie, AI przez funkcję serwerową |
|---|---|---|
| Jak działa | Klucz zapisuje się tylko na tym urządzeniu. Strona wysyła zdjęcie prosto do Claude. | Klucz trafia zaszyfrowany do Supabase. Zdjęcie idzie przez funkcję w Supabase (Edge Function), która woła Claude. |
| Plusy | Najmniej kodu. W bazie nie ma cudzych kluczy. Brak własnego kodu serwerowego. | Klucz działa na każdym urządzeniu po zalogowaniu. |
| Minusy | Na nowym urządzeniu trzeba wkleić klucz ponownie. | Przechowywanie cudzych sekretów, szyfrowanie, dodatkowa funkcja do wdrożenia i wytłumaczenia. |

**Wybrano A** (decyzja zespołu): najprostsze, najbezpieczniejsze dla kluczy i najłatwiejsze do przedstawienia.

Odrzucone od razu:
- Klucz w bazie zwykłym tekstem: wygodny, ale wyciek bazy oznaczałby wyciek kluczy.
- Osobny serwer (np. Next.js z własnymi endpointami): za dużo jak na prosty projekt.
- Baza Open Food Facts zamiast AI: zastąpiona decyzją zespołu o szacowaniu przez AI.
- PWA: niepotrzebna, wystarczy responsywna strona (aparat telefonu działa z przeglądarki).

## 5. Zakres MVP

### 5.1 Konto
- Rejestracja i logowanie mailem i hasłem (Supabase Auth). Hasło: minimum 8 znaków.
- Potwierdzanie maila wyłączone w ustawieniach Supabase. Po rejestracji użytkownik od razu jest zalogowany.
- Wylogowanie. Sesja pamiętana w przeglądarce (domyślne zachowanie Supabase).

### 5.2 Profil i cel (onboarding)
Po pierwszym zalogowaniu, dopóki nie ma profilu, użytkownik trafia na ekran „Uzupełnij profil”. Później te same dane edytuje na ekranie Profil.

Pola:
- Płeć: kobieta lub mężczyzna (potrzebna do wzoru).
- Data urodzenia (z niej wiek).
- Wzrost w cm (100–250) i waga w kg (30–300, z dokładnością do 0,1).
- Poziom aktywności (5 poziomów, współczynnik PAL):
  1. Siedzący tryb życia: 1,2
  2. Lekka aktywność (ćwiczenia 1–3 razy w tygodniu): 1,375
  3. Umiarkowana aktywność (3–5 razy w tygodniu): 1,55
  4. Duża aktywność (6–7 razy w tygodniu): 1,725
  5. Bardzo duża aktywność (praca fizyczna i treningi): 1,9
- Cel: schudnąć, utrzymać wagę, przytyć.

Wyliczenie celu dziennego:
- Podstawowa przemiana materii (wzór Mifflina-St Jeora): `10 × waga + 6,25 × wzrost − 5 × wiek + 5` dla mężczyzn, `… − 161` dla kobiet.
- Całkowite zapotrzebowanie = podstawowa przemiana × PAL.
- Korekta celu: schudnąć −500 kcal, utrzymać 0, przytyć +300 kcal. Wynik nie mniejszy niż 1200 kcal, zaokrąglony do 10 kcal.
- Makroskładniki domyślnie: białko 25%, tłuszcze 30%, węglowodany 45% kalorii (1 g białka i węglowodanów = 4 kcal, 1 g tłuszczu = 9 kcal), zaokrąglone do pełnych gramów.

Cel kaloryczny i gramatury makroskładników są zapisywane w profilu i można je poprawić ręcznie. Przycisk „Przelicz z moich danych” nadpisuje je ponownie wyliczonymi wartościami.

### 5.3 Klucz API Claude
- Pole „Klucz API Claude” na ekranie Profil, z krótką instrukcją, skąd wziąć klucz (konto w konsoli Anthropic, doładowanie środków, utworzenie klucza) i z informacją, że klucz zostaje tylko na tym urządzeniu.
- Przy zapisie aplikacja sprawdza klucz jednym darmowym zapytaniem (lista modeli). Przy błędzie autoryzacji pokazuje „Ten klucz nie działa”.
- Klucz zapisuje się w `localStorage` pod nazwą zawierającą id użytkownika (`fitato:anthropic-key:<user_id>`). Nigdy nie trafia do Supabase ani do logów.
- Po zapisie widać tylko końcówkę klucza (np. `sk-ant-…a1b2`). Przycisk „Usuń klucz” go kasuje.
- Wylogowanie usuwa klucz z przeglądarki, bo studenci często korzystają ze wspólnych komputerów.

### 5.4 Dziennik
- Ekran główny pokazuje jeden dzień, domyślnie dzisiejszy. Przyciski poprzedni i następny dzień oraz „Dziś”. Wybrany dzień jest w adresie (`/?dzien=2026-12-05`), żeby odświeżenie strony go nie gubiło.
- Pięć stałych posiłków: Śniadanie, II śniadanie, Obiad, Podwieczorek, Kolacja. Każdy pokazuje sumę kcal i listę wpisów (nazwa, porcja, kcal, B/T/W) oraz przycisk „+ Dodaj”.
- Wpis można edytować (ten sam formularz co przy dodawaniu) i usunąć (z potwierdzeniem).
- Dzień zapisujemy jako datę kalendarzową z lokalnego czasu użytkownika (`YYYY-MM-DD`), nie jako znacznik czasu, żeby wpisy wieczorne nie przeskakiwały na inny dzień przez strefy czasowe.

### 5.5 Dodawanie jedzenia
Po „+ Dodaj” (z posiłku albo z głównego przycisku „+”, który domyślnie wybiera posiłek według pory dnia) otwiera się panel z trzema drogami:

1. **Zdjęcie:** „Zrób zdjęcie” (otwiera aparat telefonu) albo „Wybierz z galerii”, plus opcjonalny krótki opis (np. „kotlet schabowy, 200 g ziemniaków, mizeria”). Następnie „Oszacuj”.
2. **Sam opis:** tekst bez zdjęcia, „Oszacuj”.
3. **Ręcznie:** pusty formularz.

Po oszacowaniu albo przy wpisie ręcznym pojawia się formularz z polami: nazwa, porcja (tekst, np. „ok. 450 g”), kcal, białko, tłuszcze, węglowodany (g), posiłek. Przy wynikach AI pod formularzem widać krótki komentarz modelu z przyjętymi założeniami oraz pewność szacunku (niska, średnia, wysoka). Użytkownik poprawia liczby i zapisuje.

Bez klucza API przyciski AI są nieaktywne, z odnośnikiem „Dodaj klucz w profilu”. Ręczny wpis działa zawsze.

Jedno zdjęcie daje jeden wpis opisujący całe danie (np. „Kurczak z ryżem i surówką”). Rozbijanie talerza na składniki nie wchodzi do MVP.

### 5.6 Podsumowanie dnia
U góry dziennika widać zjedzone i docelowe kcal, ile zostało (albo o ile przekroczono) oraz paski białka, tłuszczów i węglowodanów (zjedzone i docelowe gramy). Liczone w przeglądarce z wpisów danego dnia.

### 5.7 Szkice ekranów (telefon)

```
┌─────────────────────────────┐
│ 🥔 Fitato      ‹  Dziś  ›   │
│ 1240 / 2100 kcal            │
│ ██████████░░░░  zostało 860 │
│ B 62/131 g T 40/70 g W 150/236 g
├─────────────────────────────┤
│ Śniadanie          420 kcal │
│   Owsianka z bananem   420  │
│   + Dodaj                   │
│ II śniadanie         0 kcal │
│   + Dodaj                   │
│ Obiad              820 kcal │
│   …                         │
├─────────────────────────────┤
│  Dziennik     ( + )   Profil│
└─────────────────────────────┘

Dodaj do: Obiad · 5 grudnia
[ Zrób zdjęcie ] [ Z galerii ]
Opis (opcjonalnie): ___________
[ Oszacuj ]        [ Wpisz ręcznie ]
→ formularz z wynikiem do poprawienia → [ Zapisz ]
```

Na komputerze ten sam układ w szerszej kolumnie, nawigacja u góry zamiast dolnego paska.

## 6. Architektura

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

- Nie ma własnego serwera. „Backendem” jest Supabase: logowanie, tabele i reguły RLS, które pozwalają każdemu czytać i zmieniać tylko własne dane.
- Przeglądarka używa publicznego klucza Supabase (anon/publishable), co jest bezpieczne dzięki RLS.
- Zdjęcia nie są nigdzie przechowywane. Trafiają tylko do Claude w celu oszacowania.

**Frontend:** Vite, React, TypeScript, Tailwind CSS, React Router, `@supabase/supabase-js`, `@anthropic-ai/sdk`. Komponenty w stylu shadcn/ui pobierane przez 21st.dev, ikony lucide-react, komunikaty (toasty) przez bibliotekę Sonner. Bez dodatkowych bibliotek do stanu: małe hooki na zapytaniach supabase-js.

**Proponowana struktura repozytorium:**
```
podróba fitatu/            (repozytorium „fitato”)
├─ src/
│  ├─ lib/        supabase.ts, ai.ts, nutrition.ts, dates.ts, apiKey.ts
│  ├─ pages/      Login, Register, Onboarding, Diary, Profile
│  ├─ components/
│  └─ main.tsx, App.tsx
├─ supabase/migrations/    pliki SQL ze schematem bazy
├─ docs/                   ten dokument
├─ .github/workflows/ci-cd.yml   testy, a po nich wdrożenie
├─ vercel.json             przekierowania dla SPA i nagłówki bezpieczeństwa
├─ .env.example
└─ README.md
```

## 7. Model danych (Supabase Postgres)

**`profiles`**: jeden wiersz na użytkownika, tworzony przez aplikację po onboardingu (upsert z `id = auth.uid()`).

| kolumna | typ | uwagi |
|---|---|---|
| id | uuid, PK | `references auth.users(id) on delete cascade` |
| sex | text | `female` / `male` |
| birth_date | date | |
| height_cm | numeric(5,1) | 100–250 |
| weight_kg | numeric(5,1) | 30–300 |
| activity_level | smallint | 1–5 |
| goal | text | `lose` / `maintain` / `gain` |
| kcal_target | integer | 800–6000 |
| protein_g_target, fat_g_target, carbs_g_target | integer | ≥ 0 |
| created_at, updated_at | timestamptz | |

**`food_entries`**: wpisy w dzienniku.

| kolumna | typ | uwagi |
|---|---|---|
| id | uuid, PK | `default gen_random_uuid()` |
| user_id | uuid | `not null default auth.uid() references auth.users(id) on delete cascade` |
| eaten_on | date | dzień w dzienniku |
| meal | text | `breakfast`, `second_breakfast`, `lunch`, `snack`, `dinner` |
| name | text | 1–120 znaków |
| portion | text, null | do 60 znaków |
| kcal | integer | 0–5000 |
| protein_g, fat_g, carbs_g | numeric(6,1) | 0–500 |
| source | text | `ai_photo`, `ai_text`, `manual` |
| created_at | timestamptz | `default now()` |

Indeks na `(user_id, eaten_on)`.

**Reguły dostępu (RLS):** włączone na obu tabelach. Polityki `select`, `insert`, `update`, `delete` tylko dla roli `authenticated`, z warunkiem `(select auth.uid()) = user_id` (dla `profiles`: `= id`), także w `with check`.

Ograniczenia wartości (zakresy powyżej) są zapisane jako `check` w bazie, bo to granica zaufania. Formularze sprawdzają to samo wcześniej, żeby pokazać czytelny błąd.

Schemat powstaje wyłącznie z plików w `supabase/migrations/`. Na projekt w chmurze trafia przez Supabase CLI (`supabase link`, potem `supabase db push --remote` w CLI v3) albo przez narzędzia pluginu Supabase, jeśli CLI będzie wymagać Dockera.

## 8. Integracja z AI

- Moduł `src/lib/ai.ts` udostępnia jedną funkcję: `estimateFood({ image?, description? })`, która zwraca szacunek albo błąd z polskim komunikatem.
- Klient `@anthropic-ai/sdk` tworzony z kluczem użytkownika i `dangerouslyAllowBrowser: true`.
- Model `claude-opus-5-5`, `output_config.effort: "low"` na start (do podniesienia, jeśli szacunki będą słabe), `max_tokens` około 16000, bez streamingu.
- Zgodnie z zaleceniem dla Opus 5.5 włączamy zapasowy model przy odmowie (`fallbacks: "default"` z betą `server-side-fallback-2026-07-01`). Wykonawca potwierdza składnię w dokumentacji SDK.
- Zdjęcie przed wysłaniem jest zmniejszane w przeglądarce do maks. 1024 px dłuższego boku i zapisywane jako JPEG (jakość ok. 0,8), z poprawną orientacją z EXIF. Zmniejsza to koszt i czas oczekiwania.
- Polecenie systemowe po polsku: oszacuj wartości odżywcze całej porcji widocznej na zdjęciu (i/lub opisanej), użyj gramatury z opisu, jeśli jest podana, podaj krótko przyjęte założenia.
- Odpowiedź w wymuszonym formacie JSON (structured outputs, `output_config.format`):

```json
{
  "is_food": true,
  "name": "Kurczak z ryżem i surówką",
  "portion": "ok. 450 g",
  "kcal": 620,
  "protein_g": 42,
  "fat_g": 18,
  "carbs_g": 70,
  "confidence": "medium",
  "comment": "Przyjąłem ok. 150 g kurczaka, 200 g ugotowanego ryżu i 100 g surówki."
}
```

- Aplikacja sprawdza wynik (liczby nieujemne, w zakresach jak w bazie, wszystkie pola obecne). Przy `is_food: false` pokazuje „Nie widzę tu jedzenia”.
- Obsługa błędów z polskimi komunikatami: nieprawidłowy klucz (401), brak środków na koncie Anthropic, przeciążenie lub limit (429/529, „spróbuj ponownie”), brak sieci, odmowa modelu (`stop_reason: "refusal"`), nieczytelny format zdjęcia.
- Podczas oczekiwania stan ładowania („Ziemniak liczy…”) z możliwością anulowania.
- Pod przyciskiem „Oszacuj” informacja: „Zdjęcie trafi do Claude (Anthropic) tylko w celu oszacowania.”

## 9. Bezpieczeństwo

- RLS na każdej tabeli. Klucz `service_role` nigdy nie trafia do frontendu ani do repozytorium.
- Klucz API Claude tylko w `localStorage`, przypisany do id użytkownika, usuwany przy wylogowaniu i przyciskiem „Usuń klucz”. Nigdy nie wysyłany do Supabase ani nie logowany.
- Brak skryptów z zewnątrz (analityka, reklamy), żeby ograniczyć ryzyko kradzieży klucza przez XSS. React domyślnie zabezpiecza wyświetlany tekst.
- Nagłówek Content-Security-Policy w `vercel.json` ograniczający połączenia do adresu projektu Supabase i `api.anthropic.com` (zalecane; wykonawca dopasowuje, jeśli coś zablokuje).
- Konfiguracja (adres i publiczny klucz Supabase) jako zmienne środowiskowe w Vercel i w lokalnym `.env`, który jest w `.gitignore`. W repozytorium tylko `.env.example`. Token Vercel do wdrażania istnieje wyłącznie w sekretach GitHub Actions.
- Stopka i README: „Fitato to studencki projekt-parodia, niezwiązany z Fitatu®.”

## 10. Wygląd

- Marka: Fitato, ziemniak jako logo i maskotka (SVG), także w pustych stanach (np. pusty dzień w dzienniku).
- Ton: lekko żartobliwy (świadoma podróbka), ale aplikacja ma być naprawdę wygodna w użyciu.
- Projektowanie interfejsu skillem impeccable, z dwoma lub trzema kierunkami wizualnymi do wyboru. To jedyne miejsce, w którym zespół zostanie zapytany o wygląd.
- Dopracowanie pod telefon skillem mobile-native (strefy bezpieczne, brak powiększania przy polach formularza, poprawna wysokość ekranu), animacje oszczędne, według skilli Emila Kowalskiego.
- Dostępność: kontrast, etykiety pól, obsługa klawiaturą, `prefers-reduced-motion`.

## 11. Wdrożenie i środowiska

- **Właściciel kont:** GitHub, Vercel i Supabase należą do jednej osoby, właściciela repozytorium, i zmiany trafiają do repozytorium z jego konta. Panel Vercel z historią wdrożeń widzi tylko właściciel, więc to on prezentuje albo udostępnia ekran.
- **Repozytorium:** publiczne, https://github.com/MichalCholajczyk/fitato. Gałąź `main` to wersja produkcyjna.
- **Supabase:** jeden projekt w chmurze, region UE (Frankfurt). Ustawienia Auth: logowanie mailem i hasłem, potwierdzanie maila wyłączone, Site URL ustawiony na adres produkcyjny.
- **Potok CI/CD (GitHub Actions, jeden plik `ci-cd.yml`):**
  1. przy każdym pushu i pull requeście: `npm ci`, sprawdzenie typów, testy, build;
  2. tylko przy pushu na `main` i tylko gdy krok 1 przeszedł: wdrożenie produkcyjne na Vercel przez Vercel CLI (`vercel pull`, `vercel build --prod`, `vercel deploy --prebuilt --prod`).

  Dzięki temu zmiana z błędem nie trafi na stronę. Projekt w Vercel nie ma podłączonego Gita, więc Vercel nie wdraża niczego z pominięciem testów.
- **Vercel:** sekrety w repozytorium GitHub: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`. Zmienne środowiskowe w projekcie Vercel: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
- **Lokalnie:** `npm run dev` z `.env` wskazującym na ten sam projekt Supabase.
- **Środowiska:** lokalne i produkcja korzystają z jednej bazy Supabase. To świadome uproszczenie. Osobna baza testowa i podglądy (preview) dla pull requestów to możliwe rozszerzenia.
- **Migracje bazy:** uruchamiane ręcznie jednym poleceniem opisanym w README, przed wdrożeniem kodu, który ich wymaga. Uruchamianie migracji w potoku to możliwe rozszerzenie.
- **Usypianie Supabase:** w README instrukcja, jak „obudzić” projekt przed prezentacją (otworzyć aplikację lub panel Supabase dzień wcześniej).
- **README:** czym jest projekt, architektura, uruchomienie lokalne, zmienne środowiskowe, wdrożenie, migracje bazy, skąd wziąć klucz API, lista kontrolna testu ręcznego, zastrzeżenie o parodii.

## 12. Testy i kryteria odbioru

**Testy automatyczne (Vitest):**
- wyliczanie celu (przemiana materii, PAL, korekta celu, minimum 1200 kcal, gramatury makro),
- sumy dnia,
- walidacja odpowiedzi AI (brakujące pola, ujemne liczby, `is_food: false`),
- tworzenie daty dnia z czasu lokalnego.

**Test ręczny po każdym wdrożeniu produkcyjnym** (lista w README): rejestracja, onboarding, wpis ręczny, wpis z AI (zdjęcie i opis), edycja i usunięcie wpisu, zmiana dnia, wylogowanie usuwa klucz.

**MVP jest gotowe, gdy:**
1. Strona działa pod publicznym adresem Vercel na telefonie i komputerze.
2. Nowy użytkownik może się zarejestrować, uzupełnić profil i zobaczyć wyliczony cel.
3. Może dodać jedzenie ręcznie, z opisu i ze zdjęcia (z własnym kluczem), poprawić wynik, edytować i usuwać wpisy. Wpisy są widoczne po zalogowaniu na innym urządzeniu (klucz nie).
4. Podsumowanie dnia zgadza się z wpisami, przełączanie dni działa.
5. Użytkownik A nie widzi i nie zmieni danych użytkownika B (sprawdzone na dwóch kontach).
6. Bez klucza funkcje AI są wyłączone z instrukcją, a ręczny wpis działa.
7. Repozytorium zawiera migracje i README. Push na `main` uruchamia testy i dopiero po ich przejściu sam wdraża stronę. Zmiana z nieprzechodzącymi testami nie trafia na stronę.

## 13. Etap 2 (po wdrożeniu rdzenia, jeśli starczy czasu)

- Woda: szklanki po 250 ml, cel 2000 ml dziennie (tabela `water_logs`: użytkownik, dzień, ml).
- Waga: wpisy wagi z datą i prosty wykres (tabela `weight_logs`). Wpis wagi nie zmienia automatycznie celu.
- „Ostatnio dodane”: szybkie ponowne dodanie wcześniejszego wpisu bez płacenia za AI.

Każdy z tych punktów to osobna migracja i osobny fragment interfejsu, bez zmian w rdzeniu.

## 14. Co właściciel kont robi sam

Tych kroków nie wykona asystent, bo wymagają zakładania kont, logowania albo wklejania tokenów:
- repozytorium GitHub: gotowe (https://github.com/MichalCholajczyk/fitato); przy pierwszym wysłaniu zmian trzeba potwierdzić logowanie gita w przeglądarce,
- konto Supabase i projekt `fitato` w regionie UE, potem zalogowanie narzędzia Supabase (plugin albo `npx supabase login`),
- konto Vercel (logowanie przez GitHub), zalogowanie Vercel CLI (`npx vercel login`), utworzenie tokenu i wklejenie trzech sekretów w ustawieniach repozytorium na GitHubie,
- konto Anthropic z doładowaniem i kluczem API do testów AI i prezentacji (klucz wkleja się w aplikacji, w profilu).

## 15. Decyzje pozostawione wykonawcy

- Dokładny wygląd, kolory i typografia (po wyborze kierunku przez zespół).
- Teksty w interfejsie, hasło reklamowe, wygląd ziemniaka.
- Dokładna treść polecenia dla AI i poziom `effort`.
- Wybór konkretnych komponentów z 21st.dev.
- Czy generować typy TypeScript z bazy Supabase, czy pisać je ręcznie.
- Dopasowanie Content-Security-Policy.
- Zakres etapu 2 zależnie od czasu.

## 16. Źródła

- Centrum pomocy Fitatu: https://www.fitatu.com/pl/help
- Plany Fitatu: https://www.fitatu.com/pl/help/jakie-plany-oferuje-fitatu
- Usypianie projektów Supabase: https://supabase.com/docs/guides/platform/free-project-pausing
- Wysyłka maili w Supabase (SMTP): https://supabase.com/docs/guides/auth/auth-smtp
- Supabase CLI v3 (`--remote`): https://supabase.com/docs/guides/local-development/cli/migrating-to-v3
- Wywołania API Claude z przeglądarki: https://simonwillison.net/2024/Aug/23/anthropic-dangerous-direct-browser-access

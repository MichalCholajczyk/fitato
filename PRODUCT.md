# Product

<!-- impeccable:product-schema 1 -->

Źródło: zatwierdzony dokument projektu `docs/2026-12-05-fitato-projekt.md`. Fakty oznaczone „(wniosek)” wynikają z niego pośrednio.

## Platform

web

## Users

Studenci, którzy chcą z grubsza pilnować kalorii bez szukania produktów w bazie (wniosek). Zapisują posiłek telefonem przy jedzeniu, czasem na wspólnym komputerze. Drugą publicznością jest prowadzący przedmiot „wdrożenie aplikacji”, który ogląda aplikację na prezentacji jednej osoby z zespołu.

## Product Purpose

Fitato to studencka parodia Fitatu: dziennik kalorii, w którym zamiast bazy produktów zdjęcie i opcjonalny opis posiłku szacuje AI (Claude). Sukces to działająca publiczna strona i przejrzysty proces wdrożenia (testy w potoku, dopiero potem automatyczne wdrożenie), łatwy do opowiedzenia przez jedną osobę.

## Positioning

Zdjęcie zamiast bazy produktów: Fitato nie udaje precyzji, daje szybki szacunek do poprawienia przed zapisem. Nazwa wygląda jak literówka w „Fitatu”, a maskotką jest ziemniak.

## Operating Context

- Telefon przy posiłku (aparat otwierany z przeglądarki) albo komputer.
- Każdy użytkownik wkleja w profilu własny klucz API Claude; klucz zostaje tylko w tej przeglądarce. Bez klucza działa wpis ręczny.
- Przed prezentacją trzeba „obudzić” darmowy projekt Supabase.

## Capabilities and Constraints

- Konto (mail i hasło, bez potwierdzania maila i resetu hasła), profil z celem kcal (Mifflin-St Jeor × PAL), dziennik dnia z pięcioma stałymi posiłkami, dodawanie zdjęciem, opisem albo ręcznie, edycja i usuwanie wpisów, podsumowanie dnia z makroskładnikami.
- Interfejs tylko po polsku. Responsywna strona, nie PWA.
- Bez własnego serwera: React na Vercel, Supabase (Auth i Postgres z RLS), Claude wywoływany z przeglądarki.
- Nie-cele i etap 2: w dokumencie projektu.

## Brand Commitments

- Nazwa Fitato, ziemniak jako logo i maskotka (SVG), także w pustych stanach.
- Ton lekko żartobliwy (świadoma parodia), ale aplikacja ma być naprawdę wygodna.
- Nie kopiujemy logo, kolorów ani ekranów Fitatu 1:1. Stopka: „Fitato to studencki projekt-parodia, niezwiązany z Fitatu®.”
- Wygląd przypięty przez zespół zrzutami ekranu („Ma wyglądem być podobny do tego co widzisz w zrzutach ekranu.”): Material 3, jasne szarozielone tło, białe karty, zielony akcent, pierścień kalorii, kolorowe paski makro, dolna nawigacja z pigułką, tryb ciemny według systemu. Ze zrzutów bierzemy wygląd, nie funkcje: bez wyszukiwarki produktów i skanera kodów.

## Evidence on Hand

Nie ma prawdziwych użytkowników, opinii ani statystyk i nie wolno ich wymyślać. Dane w makietach są przykładowe.

## Product Principles

1. Szacunek, nie wyrocznia: każdy wynik AI da się poprawić przed zapisem.
2. Ręcznie działa zawsze: brak klucza albo błąd AI nigdy nie blokuje wpisu.
3. Do opowiedzenia w zdaniu: każdą funkcję da się wytłumaczyć na prezentacji jednym zdaniem.
4. Dane i klucz należą do użytkownika: RLS w bazie, klucz tylko w przeglądarce.

## Accessibility & Inclusion

Kontrast, etykiety pól, obsługa klawiaturą, `prefers-reduced-motion`.

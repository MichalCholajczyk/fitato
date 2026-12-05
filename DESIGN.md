---
name: Fitato
description: Studencka parodia licznika kalorii w spokojnym Material 3, w której zdjęcie talerza zastępuje bazę produktów.
colors:
  surface: "#f3f5f4"
  card: "#ffffff"
  ink: "#191c1a"
  ink-2: "#404943"
  ink-3: "#636b66"
  line: "#e0e4e1"
  outline: "#707973"
  primary: "#2a6b4c"
  on-primary: "#ffffff"
  tonal: "#d4e8dc"
  on-tonal: "#10301f"
  mint: "#b4f1cb"
  on-mint: "#0f5132"
  pill: "#b4f1cb"
  on-pill: "#0f5132"
  ring-track: "#e2ebe5"
  error: "#ba1a1a"
  error-soft: "#ffdad6"
  protein: "#4a7cf0"
  protein-ink: "#3a68d8"
  protein-track: "#e2e9fd"
  carbs: "#f5a524"
  carbs-ink: "#b87000"
  carbs-track: "#fdf0d8"
  fat: "#ef6461"
  fat-ink: "#e0504c"
  fat-track: "#fce3e1"
  potato: "#e2b36a"
  potato-spot: "#c08a44"
  potato-ink: "#4a3215"
typography:
  display:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  ring-numeral:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "36px"
    letterSpacing: "-0.025em"
  stat:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: "32px"
    fontFeature: "tnum"
  title-lg:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: "28px"
  title:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: "28px"
  title-sm:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: "24px"
  body:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  button:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
  label:
    fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  chip: "10px"
  tile: "12px"
  control: "14px"
  inset: "16px"
  card: "24px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-tonal:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.on-tonal}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-outline:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-text:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "44px"
  button-danger:
    textColor: "{colors.error}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "44px"
  button-icon-tonal:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.on-tonal}"
    rounded: "{rounded.full}"
    size: "44px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
    padding: "20px"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "24px 16px 7px"
    height: "56px"
  field-on-card:
    backgroundColor: "{colors.surface}"
  chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 16px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.on-tonal}"
  segmented:
    rounded: "{rounded.full}"
    height: "44px"
  nav-indicator-active:
    backgroundColor: "{colors.pill}"
    textColor: "{colors.on-pill}"
    rounded: "{rounded.full}"
    width: "64px"
    height: "32px"
  week-day-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.inset}"
    height: "60px"
  meal-icon-tile:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.on-mint}"
    rounded: "{rounded.tile}"
    size: "44px"
  ai-note:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.on-tonal}"
    rounded: "{rounded.card}"
    padding: "16px"
  form-error:
    backgroundColor: "{colors.error-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inset}"
    padding: "12px 16px"
  snackbar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
---

# Design System: Fitato

## Overview

**Creative North Star: "Spokojny dziennik z ziemniakiem"**

Fitato wygląda jak porządna aplikacja Material 3, a nie jak żart: jasne szarozielone tło, białe karty z dużym zaokrągleniem, jedna zieleń jako akcent i kolorowe makro. Parodię niosą tylko ziemniak (rysowany wektorowo, z rumieńcami i lekko przechylony) oraz zielone „o” w nazwie, które udaje literówkę w „Fitatu”. Wygląd przypiął zespół zrzutami ekranu (`ref-dziennik.png`, `ref-ekrany.webp`) słowami „zmiana wizji UI. Ma wyglądem być podobny do tego co widzisz w zrzutach ekranu.”; ze zrzutów wzięto wygląd, nie funkcje.

Gęstość jest telefonowa: jedna kolumna do 576 px, cele dotyku co najmniej 44 px, liczby duże i tabelaryczne. Głębię daje kontrast tonalny (białe karty na tle `surface`, w kartach pola w kolorze tła), nie cienie. Ciemny motyw idzie za systemem (`prefers-color-scheme`) i podmienia te same tokeny, więc komponenty nie mają osobnych wariantów ciemnych.

Strona ma się zachowywać jak aplikacja zainstalowana, choć nie jest PWA: brak niebieskiego błysku przy dotyku, 16 px w polach (iOS nie powiększa strony), `touch-action: manipulation`, bezpieczne marginesy wycięć (`viewport-fit=cover`, `.pt-safe`, `.pb-safe`), `interactive-widget=resizes-content`, `theme-color` osobno dla jasnego (#f3f5f4) i ciemnego (#0f1411) motywu, a zaznaczenie, kursor tekstowy, kontrolki natywne i pasek przewijania biorą kolory z palety.

**Key Characteristics:**
- Jeden akcent: zieleń `primary`; czerwień `error` tylko dla przekroczenia celu i usuwania.
- Makro zawsze w tych samych barwach: białko niebieskie, węglowodany bursztynowe, tłuszcz koralowy.
- Płasko: białe karty 24 px na szarozielonym tle, bez cieni rzucanych.
- Roboto 400/500/700 hostowany lokalnie, cyfry tabelaryczne w każdej zmieniającej się liczbie.
- Ziemniak w SVG w pustych stanach, przy liczeniu AI, przy logowaniu i w stopce.
- Ruch krótki, z krzywą `--ease-out`, i włączany tylko przy `prefers-reduced-motion: no-preference`.

## Colors

Chłodna, lekko zielona szarość jako papier, jedna głęboka zieleń jako głos i trzy nasycone barwy makro, które są danymi, nie dekoracją. Wartości we frontmatterze to motyw jasny; ciemne odpowiedniki są w `src/index.css` (blok `@media (prefers-color-scheme: dark)`) i w sidecarze.

### Primary
- **Zieleń Fitato** (`primary`): przycisk główny, wybrany dzień w pasku tygodnia, postęp pierścienia, ramka fokusu, linki w tekście, „o” w logo, `accent-color` i `caret-color`. W ciemnym motywie jasna mięta (#98d5b2) z ciemnym `on-primary`.
- **Na zieleni** (`on-primary`): tekst i ikony na `primary`.

### Secondary
- **Tonalna szałwia** (`tonal` / `on-tonal`): przyciski drugiego rzędu (`btn-tonal`), okrągłe „+” przy posiłkach i przycisk kalendarza, wybrany chip i segment, notka „Szacunek AI”.
- **Mięta** (`mint` / `on-mint`): kwadratowe kafelki ikon posiłków i awatar z inicjałem w profilu.
- **Pigułka nawigacji** (`pill` / `on-pill`): wskaźnik aktywnej zakładki. W jasnym motywie ma tę samą wartość co `mint`, w ciemnym się rozchodzą (pigułka jasna #a8e6c0, mięta ciemna #1f4a34), dlatego to osobne tokeny.

### Tertiary
- **Białko** (`protein`, `protein-ink`, `protein-track`): niebieski.
- **Węglowodany** (`carbs`, `carbs-ink`, `carbs-track`): bursztynowy.
- **Tłuszcz** (`fat`, `fat-ink`, `fat-track`): koralowy.
  Wypełnienie (`protein` / `carbs` / `fat`) idzie na kropki, paski i pasek proporcji; `*-track` to tło paska; `*-ink` tylko dla dużych liczb (24 px) w podsumowaniu wpisu.
- **Ziemniak** (`potato`, `potato-spot`, `potato-ink`): ciało, plamki oraz kontur, oczy i uśmiech maskotki. Nie są nadpisywane w ciemnym motywie.

### Neutral
- **Szarozielony papier** (`surface`): tło strony, górne paski, pola tekstowe wewnątrz kart. Ciemny: #0f1411.
- **Biała karta** (`card`): karty, dolna nawigacja, pola poza kartą. Ciemny: #1a201c.
- **Atrament** (`ink`): tekst główny; też tło snackbara (odwrócone kolory).
- **Atrament 2** (`ink-2`): tekst pomocniczy, etykiety pól, nieaktywna nawigacja, strzałki paska tygodnia.
- **Atrament 3** (`ink-3`): placeholder i pływająca etykieta pustego pola, numeracja list. Ma 5.01:1 na `surface`.
- **Linia** (`line`): dzielniki w kartach (Zjedzone | Cel, wpisy w posiłku, wiersze profilu, „albo”).
- **Obrys** (`outline`): obrys `btn-outline`, chipów i przełącznika segmentowego; kolor paska przewijania.
- **Tor pierścienia** (`ring-track`): niewypełniona część pierścienia kcal.
- **Błąd** (`error` / `error-soft`): pierścień po przekroczeniu celu, `btn-danger`, ramka niepoprawnego pola; miękkie tło komunikatu błędu i potwierdzenia usunięcia.

### Named Rules
**The One Green Rule.** Jedyny akcent interfejsu to `primary` i jego pochodne tonalne. Barwy makro są danymi, a `error` pojawia się tylko przy przekroczeniu celu i przy usuwaniu.

**The Fixed Macro Colors Rule.** Białko jest zawsze niebieskie, węglowodany bursztynowe, tłuszcz koralowy: w kropce, pasku, pasku proporcji i w liczbie. Kolejność też jest stała: białko, węgle, tłuszcz.

**The Large-Ink Rule.** `carbs-ink` i `fat-ink` spełniają tylko próg 3:1 dla dużego tekstu na białej karcie, dlatego wolno ich używać wyłącznie na liczby co najmniej 24 px. Mniejszy tekst o makro pisze się w `ink` albo `ink-2` z kolorową kropką obok.

**The Paired Tokens Rule.** Każde wypełnienie ma swoją parę `on-*` (`primary`/`on-primary`, `tonal`/`on-tonal`, `mint`/`on-mint`, `pill`/`on-pill`). Tekstu na wypełnieniu nie bierze się z innej pary.

## Typography

**Display Font:** Roboto (z `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Roboto (ta sama rodzina)

**Character:** Jedna rodzina w trzech wagach (400, 500, 700), hostowana z `@fontsource/roboto`. Hierarchię robią rozmiar i waga, nie druga czcionka; nagłówki i duże liczby mają `tracking-tight` (-0.025em).

### Hierarchy
- **Display** (700, 34px, 1.25): nazwa „Fitato” na ekranie logowania i rejestracji.
- **Ring numeral** (700, 32px, 1): liczba kcal w środku pierścienia.
- **Headline** (700, 28px, 36px): „Dzisiaj” albo nazwa dnia na ekranie Dziennika i powitanie „Cześć!” w ankiecie startowej; tylko te dwa ekrany mają duży nagłówek, jak na zrzutach.
- **Stat** (500, 24px, 32px): cztery liczby podsumowania wpisu (kcal, białko, węgle, tłuszcz).
- **Title large** (700, 20px): imię na karcie profilu.
- **Title** (500, 18px): tytuł górnego paska (`TopBar`, „Profil”), „Ziemniak liczy…”, cyfra dnia w pasku tygodnia; 700 w nagłówku karty logowania.
- **Title small** (700, 16px): nagłówki sekcji i kart („Posiłki”, „Klucz API Claude”); 500 dla nazw posiłków.
- **Body** (400, 16px, 24px): treść pól, nazwy wpisów.
- **Body small** (400/500, 14px, 20px): linie z kcal i makro, opisy, wiersze profilu, chipy i segmenty (500).
- **Button** (500, 15px): wszystkie `.btn`.
- **Label** (400/500, 12px, 16px): etykieta pola w stanie podniesionym, dni tygodnia, podpisy liczb, etykiety dolnej nawigacji (500), stopka.

### Named Rules
**The Tabular Numbers Rule.** Każda liczba, która się zmienia albo stoi w kolumnie (kcal, gramy, dni w pasku tygodnia, wiersze profilu), ma klasę `.tabular`.

**The Headline Rule.** Duży nagłówek 28 px mają tylko Dziennik i ankieta startowa, tak jak na zrzutach. Pozostałe ekrany, także zakładka Profil, zaczynają się tytułem 18 px / 500 w pasku wysokim 64 px.

## Layout

Jedna kolumna wyśrodkowana, `max-width` 576 px (`max-w-xl`) z marginesem 16 px po bokach; ekrany logowania i stany awaryjne mają 384 px (`max-w-sm`) i są wyśrodkowane w pionie. Na telefonie nawigacja jest przyklejona na dole (biała, `pb-safe`), a treść ma pod sobą zapas `env(safe-area-inset-bottom) + 112px`. Od 768 px (`md`) dolny pasek znika i pojawia się przyklejony górny pasek 64 px z logo po lewej i zakładkami po prawej, w tej samej szerokości 576 px. Ekrany pełnoekranowe (dodawanie, edycja) nie mają nawigacji, tylko `TopBar` ze strzałką wstecz.

Rytm: karty i bloki dzielą odstępy 12 px (lista posiłków, profil), formularze 16 px, nowa sekcja zaczyna się 24 px niżej. Wnętrze kart: 20 px w kartach podsumowania i profilu, 16 px w podsumowaniu wpisu i notce AI, 14 px w nagłówku karty posiłku. Pola makro stoją w siatce trzech kolumn z odstępem 8 px, podsumowanie wpisu w czterech.

Pierwszy widok Dziennika: powitanie „Cześć, imię” (14 px, `ink-2`) i nagłówek dnia, po prawej tonalny okrągły przycisk kalendarza 48 px; pod nimi pasek tygodnia (strzałki przesuwają o jeden dzień); dalej karta podsumowania (pierścień o szerokości `clamp(112px, 34vw, 148px)` po lewej, trzy paski makro po prawej, Zjedzone | Cel pod linią) i lista kart posiłków.

## Elevation & Depth

System jest płaski. Głębię daje tylko kontrast tonalny: biała `card` na `surface`, a w karcie pole w kolorze `surface`. Jedyne `box-shadow` w kodzie to wewnętrzne obrysy (`inset 0 0 0 1px` dla obrysu, `inset 0 0 0 2px` dla fokusu i błędu pola), czyli linie, nie uniesienie. Stany najechania i naciśnięcia to warstwy koloru (`color-mix`, 8% treści na tle; 4% i 6% atramentu na wierszu listy), a nie cienie. Snackbar (Sonner) wyróżnia się odwróceniem kolorów (`ink` na tle, `surface` w tekście), też bez cienia.

### Named Rules
**The Flat Card Rule.** Nic nie rzuca cienia. Jeśli element trzeba wyróżnić, dostaje inne tło tonalne albo obrys `inset`.

**The Real-Pointer Hover Rule.** Warstwy najechania istnieją tylko pod `(hover: hover) and (pointer: fine)` (w CSS jawnie, w Tailwind 4 przez wariant `hover:`), żeby na telefonie nic się nie „przyklejało”.

## Shapes

Zaokrąglenia rosną z rozmiarem elementu: chip 10 px, kafelek ikony posiłku 12 px, przyciski, pola i snackbar 14 px, małe wstawki wewnątrz kart (komunikat błędu, potwierdzenie usunięcia, zapisany klucz) i pigułka dnia tygodnia 16 px, karty, notka AI, podgląd zdjęcia i wysokie przyciski aparatu i galerii 24 px. Pełne koło (9999 px) mają przyciski ikonowe, przełącznik segmentowy, pigułki nawigacji, kropki makro i paski postępu. Paski makro mają 6 px wysokości, pasek proporcji we wpisie 8 px, pierścień kreskę 14 px z zaokrąglonym końcem. Jedyna forma nieregularna to ziemniak: obły kształt obrócony o -15°.

## Components

### Buttons
Pewne i miękkie, pełna szerokość w formularzach.
- **Shape:** łagodnie zaokrąglony prostokąt (14px), wysokość co najmniej 48 px, padding 0 20 px, ikona 18–20 px z odstępem 8 px.
- **Primary:** `primary` na tle, `on-primary` w tekście. Jedna główna akcja na ekran (Zapisz, Oszacuj, Dodaj do dziennika, Zaloguj się).
- **Tonal:** `tonal` / `on-tonal` dla akcji drugiego rzędu („Edytuj profil”, wysokie kafle „Zrób zdjęcie” i „Z galerii” 96 px z rogiem 24 px).
- **Outline:** obrys 1 px `outline`, tekst `primary` („Wyloguj się”, „Wpisz ręcznie”, „Anuluj” przy liczeniu).
- **Text / Danger:** 44 px, padding 0 12 px, tekst `primary` albo `error`, bez tła.
- **Icon:** koło 44 px (kalendarz 48 px), wariant tonalny dla „+” przy posiłkach.
- **Hover / Focus / Active:** warstwa 8% koloru treści tylko przy prawdziwym kursorze; fokus to obrys 2 px `primary` z odstępem 2 px; naciśnięcie skaluje do 0.97 (ikonowe 0.92) w 120 ms z `--ease-out`; wyłączony przycisk ma krycie 0.45.

### Chips
- **Style:** róg 10 px, wysokość 44 px, padding 0 16 px, obrys 1 px `outline`, tekst 14 px / 500.
- **State:** wybrany chip i segment dostają `tonal` / `on-tonal`, obrys znika, przed etykietą pojawia się ikona `Check` 18 px. Pod spodem są prawdziwe pola radio. Przełącznik segmentowy (płeć) to pigułka z obrysem i pionowymi liniami między segmentami; chipy (cel) zawijają się z odstępem 8 px.

### Cards / Containers
- **Corner Style:** 24 px.
- **Background:** `card`; notka „Szacunek AI” to wyjątek w `tonal` z ikoną `Sparkles`, poziomem pewności i przyciskiem „Oszacuj jeszcze raz”.
- **Shadow Strategy:** brak, patrz Elevation & Depth.
- **Border:** brak; wewnętrzne podziały to linia 1 px `line`.
- **Internal Padding:** 20 px, 16 px albo 14 px (patrz Layout).

### Inputs / Fields
- **Style:** wypełnione pole Material 3: kafelek 14 px, wysokość 56 px, padding 24 px 16 px 7 px, tekst 16 px. Poza kartą tło `card`, wewnątrz karty `surface`. Etykieta siedzi w polu: w pustym polu bez fokusu udaje podpowiedź (16 px, `ink-3`), po wpisaniu albo fokusie unosi się do 12 px `ink-2` (150 ms). Jednostka („kcal”, „g”) stoi po prawej w `ink-2` i chowa się w pustym polu. Lista rozwijana ma własną strzałkę 24 px.
- **Focus:** wewnętrzna ramka 2 px `primary`.
- **Error / Disabled:** ramka 2 px `error` (`data-invalid`), komunikat w `FormError` (`error-soft`, róg 16 px, `role="alert"`); wyłączone pole ma krycie 0.5.

### Navigation
- **Telefon:** biały pasek na dole, dwie zakładki (Dziennik, Profil). Ikona 22 px w pigułce 64 × 32 px nad etykietą 12 px / 500. Aktywna zakładka: pigułka `pill`, ikona `on-pill` i wypełniona (okładka książki, sylwetka), etykieta `ink`; nieaktywna: ikona tylko obrysowana, etykieta `ink-2`. Naciśnięcie daje 12% `primary` w pigułce.
- **Od 768 px:** górny pasek 64 px na tle `surface`, logo 32 px, zakładki jako pigułki 40 px z ikoną 20 px i etykietą 14 px / 500, aktywna w `pill` z wypełnioną ikoną.
- **TopBar ekranów pełnoekranowych:** strzałka wstecz w przycisku ikonowym i tytuł 18 px / 500, przyklejony, tło `surface`.

### Pasek tygodnia
Siedem dni (pon–niedz) w siatce, każdy 60 px wysokości, max 44 px szerokości, róg 16 px. Wybrany dzień: pełna zieleń `primary` z `on-primary`. Dzisiejszy, gdy nie jest wybrany: cyfra w `primary` z podkreśleniem 2 px. Strzałki po bokach przesuwają o jeden dzień.

### Karta podsumowania dnia
Pierścień (tor `ring-track`, postęp `primary`, po przekroczeniu celu `error` i podpis „kcal ponad cel”) z liczbą 32 px w środku; obok trzy wiersze makro: kropka 8 px, nazwa, „zjedzone / cel g” z pogrubioną liczbą zjedzoną i pasek 6 px na torze `*-track`. Pod linią dwie kolumny: Zjedzone i Cel. Pierścień i paski animują się 700 ms z `--ease-out`.

### Karta posiłku
Kafelek mięty 44 px z ikoną posiłku (Coffee, Hamburger, Soup, Cookie, Moon z lucide-react), nazwa 16 px / 500, linia „kcal · B · W · T” w `ink-2`, tonalne okrągłe „+” po prawej jako główna akcja. Wpisy pod linią są wierszami-linkami wyrównanymi do tekstu nagłówka (wcięcie 70 px), kcal po prawej; naciśnięcie przyciemnia wiersz o 6% atramentu.

### Podsumowanie wpisu
Cztery liczby 24 px / 500 (kcal w `ink`, makro w `*-ink`) z podpisami 12 px, pod nimi pasek proporcji kalorii z makro (8 px, trzy segmenty w kolorach makro) i legenda z procentami.

### Ziemniak
Maskotka w inline SVG (`Potato.tsx`, ten sam rysunek co `public/favicon.svg`), kolory z tokenów `potato-*`. Rozmiary w kodzie: 32 px (stopka, logo), 44 px (pusty dzień, brak klucza), 96 px (logowanie), 104 px (liczenie AI, z animacją `wobble`: ±7° i 4 px w górę, 1.1 s, w obie strony). Logo to ziemniak plus „Fitat” i „o” w `primary`, tekst 0.75 rozmiaru ziemniaka.

### Ruch
Wszystkie animacje treści są za `prefers-reduced-motion: no-preference`: pierścień (700 ms offset, 300 ms kolor), paski makro (700 ms), `wobble`, `fade-in` (220 ms, 6 px w górę) przy wejściu stanów i formularza. Krzywa domyślna to `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`). Przejścia kolorów stanów trwają 150 ms; skala przy naciśnięciu przycisku (120 ms) nie jest bramkowana.

### Znane luki
Paski makro zatrzymują się na 100% i nie sygnalizują przekroczenia celu, choć pierścień kcal zmienia się wtedy na `error`. Recenzja wykończenia zostawiła to otwarte świadomie; to brak, nie reguła do naśladowania.

## Do's and Don'ts

### Do:
- **Do** trzymaj jeden akcent: `primary` dla głównej akcji, wyboru i fokusu, `tonal` dla drugiego rzędu.
- **Do** pokazuj makro zawsze w kolejności białko, węgle, tłuszcz i w ich stałych barwach (`protein`, `carbs`, `fat`).
- **Do** używaj `*-ink` makro tylko na liczby co najmniej 24 px; mniejszy tekst w `ink` lub `ink-2` z kolorową kropką.
- **Do** dawaj każdej zmieniającej się liczbie `.tabular`.
- **Do** stawiaj białe karty 24 px na `surface`, a pola wewnątrz kart w kolorze `surface`.
- **Do** zostawiaj pola na 16 px i cele dotyku na co najmniej 44 px.
- **Do** bramkuj warstwy najechania przez `(hover: hover) and (pointer: fine)`, a animacje treści przez `prefers-reduced-motion: no-preference`.
- **Do** używaj ziemniaka w SVG w pustych stanach i przy czekaniu na AI.
- **Do** dodawaj nowy kolor jako parę tokenów w `@theme` z ciemnym odpowiednikiem w bloku `prefers-color-scheme: dark`.

### Don't:
- **Don't** dodawaj cieni rzucanych ani drugiego koloru akcentu.
- **Don't** używaj `error` poza przekroczeniem celu, błędem pola i usuwaniem.
- **Don't** zamieniaj ani mieszaj barw makro między składnikami.
- **Don't** dawaj dużego nagłówka 28 px innym ekranom niż Dziennik i ankieta startowa.
- **Don't** wstawiaj ziemniaka jako obrazka rastrowego ani emoji; jest jeden rysunek SVG.
- **Don't** kopiuj logo, kolorów ani ekranów Fitatu 1:1.
- **Don't** wpisuj kolorów na sztywno w komponentach interfejsu; bierz tokeny, żeby działał ciemny motyw (rumieńce i blaski w oczach ziemniaka to część rysunku, nie wzór).

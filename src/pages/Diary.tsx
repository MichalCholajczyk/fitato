import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Cookie,
  Hamburger,
  Moon,
  Plus,
  Soup,
  type LucideIcon,
} from "lucide-react";
import { Potato } from "../components/Potato";
import { addDays, dayLabel, diaryPath, isISODate, longDate, todayISO, weekDays } from "../lib/dates";
import { errorMessage, fetchEntries } from "../lib/db";
import { fmtInt } from "../lib/forms";
import { MEALS } from "../lib/meals";
import { sumEntries, type Totals } from "../lib/nutrition";
import type { FoodEntry, MealId, Profile } from "../lib/types";

const MEAL_ICONS: Record<MealId, LucideIcon> = {
  breakfast: Coffee,
  second_breakfast: Hamburger,
  lunch: Soup,
  snack: Cookie,
  dinner: Moon,
};
const WEEKDAYS = ["pon", "wt", "śr", "czw", "pt", "sob", "niedz"];

const macroLine = (t: Totals) => `B ${fmtInt(t.protein)} · W ${fmtInt(t.carbs)} · T ${fmtInt(t.fat)}`;

export function Diary({ profile }: { profile: Profile }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const today = todayISO();
  const param = params.get("dzien");
  const day = isISODate(param) ? param : today;

  const [loaded, setLoaded] = useState<{ day: string; entries: FoodEntry[] } | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setError("");
    fetchEntries(profile.id, day).then(
      (entries) => active && setLoaded({ day, entries }),
      (err) => active && setError(errorMessage(err)),
    );
    return () => {
      active = false;
    };
  }, [profile.id, day, attempt]);

  // Wpisy innego dnia nie mogą mignąć pod nagłówkiem nowego: do czasu odpowiedzi pokazujemy stan ładowania.
  const entries = loaded?.day === day ? loaded.entries : null;
  const totals = sumEntries(entries ?? []);

  return (
    <>
      <header className="flex items-start justify-between gap-3 pt-4 pb-3">
        <div className="min-w-0">
          <p className="truncate text-sm text-ink-2">
            {profile.display_name ? `Cześć, ${profile.display_name}` : "Cześć!"}
          </p>
          <h1 className="text-[28px] leading-9 font-bold tracking-tight">
            {dayLabel(day, today)}
            <span className="sr-only">, {longDate(day)}</span>
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-1 pt-1">
          {day !== today && (
            <Link to="/" className="btn btn-text">
              Dziś
            </Link>
          )}
          <DatePicker day={day} onPick={(d) => navigate(diaryPath(d))} />
        </div>
      </header>

      <WeekStrip day={day} today={today} />

      <Summary totals={totals} profile={profile} loading={!entries} />

      <section aria-labelledby="posilki" aria-busy={!entries} className="mt-6">
        <h2 id="posilki" className="mb-3 px-1 text-base font-bold">
          Posiłki
        </h2>
        {error && (
          <div className="card mb-3 flex items-center gap-3 p-4">
            <p role="alert" className="flex-1 text-sm">
              Nie udało się wczytać wpisów. {error}
            </p>
            <button type="button" className="btn btn-text" onClick={() => setAttempt((n) => n + 1)}>
              Spróbuj ponownie
            </button>
          </div>
        )}
        {entries?.length === 0 && (
          <div className="fade-in mb-3 flex items-center gap-3 px-1">
            <Potato size={44} className="shrink-0" />
            <p className="text-sm text-ink-2">
              {day === today
                ? "Ziemniak czeka na pierwszy posiłek. Dodaj go przyciskiem + przy wybranym posiłku."
                : "Tego dnia nic nie zapisano."}
            </p>
          </div>
        )}
        <div className="grid gap-3">
          {MEALS.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              day={day}
              entries={entries?.filter((e) => e.meal === meal.id) ?? null}
            />
          ))}
        </div>
      </section>
    </>
  );
}

/** Przycisk z kalendarzem: otwiera natywny wybór daty przeglądarki. */
function DatePicker({ day, onPick }: { day: string; onPick: (day: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <span className="relative">
      <button
        type="button"
        className="btn-icon btn-icon-tonal size-12"
        aria-label="Wybierz dzień z kalendarza"
        onClick={() => {
          try {
            input.current?.showPicker();
          } catch {
            input.current?.focus();
          }
        }}
      >
        <CalendarDays size={22} aria-hidden="true" />
      </button>
      <input
        ref={input}
        type="date"
        value={day}
        onChange={(e) => isISODate(e.target.value) && onPick(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
      />
    </span>
  );
}

function WeekStrip({ day, today }: { day: string; today: string }) {
  return (
    <nav aria-label="Tydzień" className="-mx-3 mb-4 flex items-center">
      <Link to={diaryPath(addDays(day, -1))} className="btn-icon text-ink-2" aria-label="Poprzedni dzień">
        <ChevronLeft size={24} aria-hidden="true" />
      </Link>
      <ol className="grid flex-1 grid-cols-7">
        {weekDays(day).map((d, i) => {
          const selected = d === day;
          const isToday = d === today;
          return (
            <li key={d}>
              <Link
                to={diaryPath(d)}
                aria-label={`${longDate(d)}${isToday ? ", dziś" : ""}`}
                aria-current={selected ? "page" : undefined}
                className={`mx-auto flex h-[60px] w-full max-w-11 flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors duration-150 ${
                  selected ? "bg-primary text-on-primary" : "hover:bg-primary/8 active:bg-primary/12"
                }`}
              >
                <span className={`text-xs ${selected ? "" : "text-ink-2"}`}>{WEEKDAYS[i]}</span>
                <span
                  className={`tabular text-lg leading-6 font-medium ${isToday && !selected ? "text-primary underline decoration-2 underline-offset-4" : ""}`}
                >
                  {Number(d.slice(8))}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <Link to={diaryPath(addDays(day, 1))} className="btn-icon text-ink-2" aria-label="Następny dzień">
        <ChevronRight size={24} aria-hidden="true" />
      </Link>
    </nav>
  );
}

const RADIUS = 64;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const MACROS = [
  { key: "protein", label: "Białko", target: "protein_g_target", fill: "bg-protein", track: "bg-protein-track" },
  { key: "carbs", label: "Węgle", target: "carbs_g_target", fill: "bg-carbs", track: "bg-carbs-track" },
  { key: "fat", label: "Tłuszcz", target: "fat_g_target", fill: "bg-fat", track: "bg-fat-track" },
] as const;

function Summary({ totals, profile, loading }: { totals: Totals; profile: Profile; loading: boolean }) {
  const target = profile.kcal_target;
  const left = target - totals.kcal;
  const over = left < 0;
  const progress = Math.min(totals.kcal / target, 1);

  return (
    <section aria-label="Podsumowanie dnia" className="card p-5">
      <div className="flex items-center gap-5">
        <div
          className="relative grid shrink-0 place-items-center"
          style={{ width: "clamp(112px, 34vw, 148px)", aspectRatio: "1" }}
        >
          <svg viewBox="0 0 148 148" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="74" cy="74" r={RADIUS} fill="none" strokeWidth="14" className="stroke-ring-track" />
            <circle
              cx="74"
              cy="74"
              r={RADIUS}
              fill="none"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
              opacity={progress > 0 ? 1 : 0}
              className={`ring-progress ${over ? "stroke-error" : "stroke-primary"}`}
            />
          </svg>
          <p className="relative text-center">
            <span className="tabular block text-[32px] leading-none font-bold tracking-tight">
              {loading ? "–" : fmtInt(Math.abs(left))}
            </span>
            <span className="mt-1.5 block text-xs text-ink-2">{over ? "kcal ponad cel" : "kcal zostało"}</span>
          </p>
        </div>

        <div className="grid min-w-0 flex-1 gap-3.5">
          {MACROS.map((m) => {
            const eaten = totals[m.key];
            const goal = profile[m.target];
            return (
              <div key={m.key}>
                <p className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
                  <span className="flex items-center gap-2">
                    <span className={`size-2 rounded-full ${m.fill}`} aria-hidden="true" />
                    {m.label}
                  </span>
                  <span className="tabular text-ink-2">
                    <b className="font-bold text-ink">{fmtInt(eaten)}</b> / {fmtInt(goal)} g
                  </span>
                </p>
                <div className={`mt-1.5 h-1.5 overflow-hidden rounded-full ${m.track}`} aria-hidden="true">
                  <div
                    className={`bar-fill h-full rounded-full ${m.fill}`}
                    style={{ width: `${goal > 0 ? Math.min(eaten / goal, 1) * 100 : 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 border-t border-line pt-4 text-center">
        <p>
          <span className="tabular block text-base font-bold">{fmtInt(totals.kcal)} kcal</span>
          <span className="text-sm text-ink-2">Zjedzone</span>
        </p>
        <p className="border-l border-line">
          <span className="tabular block text-base font-bold">{fmtInt(target)} kcal</span>
          <span className="text-sm text-ink-2">Cel</span>
        </p>
      </div>
    </section>
  );
}

function MealCard({
  meal,
  day,
  entries,
}: {
  meal: { id: MealId; label: string };
  day: string;
  entries: FoodEntry[] | null;
}) {
  const Icon = MEAL_ICONS[meal.id];
  const totals = sumEntries(entries ?? []);
  const headingId = `meal-${meal.id}`;

  return (
    <section aria-labelledby={headingId} className="card overflow-hidden">
      <div className="flex items-center gap-3 p-3.5 pr-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-on-mint">
          <Icon size={24} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 id={headingId} className="text-base leading-6 font-medium">
            {meal.label}
          </h3>
          <p className="tabular truncate text-sm text-ink-2">
            {!entries ? "…" : entries.length ? `${fmtInt(totals.kcal)} kcal · ${macroLine(totals)}` : "0 kcal"}
          </p>
        </div>
        <Link
          to={`/dodaj?dzien=${day}&posilek=${meal.id}`}
          className="btn-icon btn-icon-tonal"
          aria-label={`Dodaj do: ${meal.label}`}
        >
          <Plus size={24} aria-hidden="true" />
        </Link>
      </div>

      {entries && entries.length > 0 && (
        <ul className="mx-3.5 border-t border-line pt-1 pb-2">
          {entries.map((e) => (
            <li key={e.id}>
              <Link to={`/wpis/${e.id}`} className="row-link -mx-3.5 flex items-center gap-3 py-2.5 pr-4 pl-[70px]">
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-base">{e.name}</span>
                  <span className="tabular block truncate text-sm text-ink-2">
                    {[e.portion, macroLine({ kcal: e.kcal, protein: e.protein_g, carbs: e.carbs_g, fat: e.fat_g })]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </span>
                <span className="tabular shrink-0 text-sm">{fmtInt(e.kcal)} kcal</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

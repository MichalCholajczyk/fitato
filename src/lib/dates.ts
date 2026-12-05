// Dzień w dzienniku to data kalendarzowa z lokalnego czasu (YYYY-MM-DD), nie znacznik czasu UTC.
const pad = (n: number) => String(n).padStart(2, "0");

export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

function fromISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function isISODate(s: string | null | undefined): s is string {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  return toISODate(fromISO(s)) === s;
}

export function addDays(iso: string, days: number): string {
  const d = fromISO(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

const longFormat = new Intl.DateTimeFormat("pl-PL", { weekday: "long", day: "numeric", month: "long" });
const shortFormat = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long" });

/** „Dzisiaj”, „Wczoraj”, „Jutro” albo data, np. „30 listopada”. */
export function dayLabel(iso: string, today: string): string {
  if (iso === today) return "Dzisiaj";
  if (iso === addDays(today, -1)) return "Wczoraj";
  if (iso === addDays(today, 1)) return "Jutro";
  return shortDate(iso);
}

export function shortDate(iso: string): string {
  return shortFormat.format(fromISO(iso));
}

/** Np. „sobota, 5 grudnia”. */
export function longDate(iso: string): string {
  return longFormat.format(fromISO(iso));
}

/** Siedem dni (od poniedziałku do niedzieli) tygodnia, w którym leży `iso`. */
export function weekDays(iso: string): string[] {
  const monday = addDays(iso, -((fromISO(iso).getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

/** Adres dziennika dla danego dnia; dzisiejszy dzień nie potrzebuje parametru. */
export function diaryPath(day: string): string {
  return day === todayISO() ? "/" : `/?dzien=${day}`;
}

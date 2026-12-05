import { Link, NavLink, Outlet } from "react-router";
import { Book, UserRound } from "lucide-react";
import { Logo } from "./Potato";

// Jak na zrzutach: ikona otwartej zakładki (NavLink z klasą `group`) jest wypełniona, pozostałe tylko obrysowane.
function DiaryIcon({ size }: { size: number }) {
  return (
    <Book size={size} aria-hidden="true">
      {/* Wypełniona okładka; kartki na dole zostają obrysowane, żeby nadal było widać książkę. */}
      <path
        d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v14H6.5A2.5 2.5 0 0 0 4 19.5Z"
        className="hidden fill-current group-aria-[current=page]:inline"
      />
    </Book>
  );
}

function ProfileIcon({ size }: { size: number }) {
  return <UserRound size={size} aria-hidden="true" className="group-aria-[current=page]:fill-current" />;
}

const NAV = [
  { to: "/", label: "Dziennik", Icon: DiaryIcon },
  { to: "/profil", label: "Profil", Icon: ProfileIcon },
];

/** Ekrany z nawigacją: na telefonie pasek na dole (jak na zrzutach), na komputerze u góry. */
export function AppShell() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 hidden bg-surface md:block">
        <div className="mx-auto flex h-16 max-w-xl items-center justify-between px-4">
          <Link to="/" aria-label="Fitato, dziennik" className="rounded-lg">
            <Logo size={32} />
          </Link>
          <nav aria-label="Główna">
            <ul className="flex gap-1">
              {NAV.map(({ to, label, Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end
                    className="group flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink-2 transition-colors hover:bg-primary/8 aria-[current=page]:bg-pill aria-[current=page]:text-on-pill"
                  >
                    <Icon size={20} />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="pt-safe mx-auto max-w-xl px-4 pb-[calc(env(safe-area-inset-bottom,0px)+112px)] md:pb-16">
        <Outlet />
      </main>

      <nav aria-label="Główna" className="pb-safe fixed inset-x-0 bottom-0 z-20 bg-card md:hidden">
        <ul className="grid grid-cols-2">
          {NAV.map(({ to, label, Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className="group flex flex-col items-center gap-1 pt-3 pb-4 text-xs font-medium text-ink-2 aria-[current=page]:text-ink"
              >
                <span className="grid h-8 w-16 place-items-center rounded-full transition-colors duration-200 group-active:bg-primary/12 group-aria-[current=page]:bg-pill group-aria-[current=page]:text-on-pill">
                  <Icon size={22} />
                </span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

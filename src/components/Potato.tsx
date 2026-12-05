// Maskotka Fitato (ten sam rysunek co public/favicon.svg). Kolory z motywu.
export function Potato({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <g transform="rotate(-15 32 32)">
        <path
          d="M5.5 33C5 22 15 12.5 30 12c8-.3 13 2.5 19 3.5 7 1.5 10.5 8.5 10 16.5-.5 10-9 19-23 20-6 .5-9-1.5-15-1.5C11 50.5 6 43 5.5 33Z"
          className="fill-potato stroke-potato-ink"
          strokeWidth="2.5"
        />
        <g className="fill-potato-spot">
          <ellipse cx="13.5" cy="27" rx="2" ry="1.4" />
          <ellipse cx="47" cy="19.5" rx="1.6" ry="1.2" />
          <ellipse cx="51" cy="39" rx="1.7" ry="1.2" />
          <ellipse cx="21" cy="46" rx="1.4" ry="1" />
        </g>
        <ellipse cx="19.5" cy="36.5" rx="3" ry="1.9" fill="#f19a7b" opacity="0.55" />
        <ellipse cx="44.5" cy="36.5" rx="3" ry="1.9" fill="#f19a7b" opacity="0.55" />
        <g className="fill-potato-ink">
          <circle cx="25" cy="30" r="2.6" />
          <circle cx="39" cy="30" r="2.6" />
        </g>
        <circle cx="25.9" cy="29.1" r="0.85" fill="#fff" />
        <circle cx="39.9" cy="29.1" r="0.85" fill="#fff" />
        <path d="M27.5 37q4.5 4 9 0" fill="none" className="stroke-potato-ink" strokeWidth="2.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Logo: ziemniak i nazwa, w której „o” to celowa literówka w „Fitatu”. */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Potato size={size} />
      <span className="font-bold tracking-tight" style={{ fontSize: size * 0.75 }}>
        Fitat<span className="text-primary">o</span>
      </span>
    </span>
  );
}

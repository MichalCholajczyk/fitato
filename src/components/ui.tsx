import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useLocation, useNavigate } from "react-router";
import { ArrowLeft, Check } from "lucide-react";

/** Wstecz w historii, a gdy strona była otwarta bezpośrednio (np. po odświeżeniu): przejście pod `fallback`. */
export function useBack(fallback: string) {
  const navigate = useNavigate();
  const location = useLocation();
  return () => (location.key === "default" ? navigate(fallback, { replace: true }) : navigate(-1));
}

/** Górny pasek ekranu pełnoekranowego: strzałka wstecz i tytuł, jak „Dodaj: Obiad” na zrzutach. */
export function TopBar({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <header className="pt-safe sticky top-0 z-10 -mx-4 bg-surface px-2">
      <div className="flex h-16 items-center gap-1">
        {onBack && (
          <button type="button" className="btn-icon" onClick={onBack} aria-label="Wróć">
            <ArrowLeft size={24} />
          </button>
        )}
        <h1 className={`min-w-0 flex-1 truncate text-lg font-medium ${onBack ? "" : "pl-2"}`}>{title}</h1>
        {right}
      </div>
    </header>
  );
}

/** Ekran bez dolnej nawigacji (dodawanie, edycja), wyśrodkowany na komputerze. */
export function Screen({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-xl px-4 pb-[calc(env(safe-area-inset-bottom,0px)+32px)]">{children}</div>;
}

type FieldProps = { label: string; suffix?: string; invalid?: boolean } & InputHTMLAttributes<HTMLInputElement>;

export function Field({ label, suffix, invalid, placeholder, className = "", ...input }: FieldProps) {
  const id = useId();
  return (
    <div className={`field ${placeholder ? "" : "field-float"} ${className}`} data-invalid={invalid || undefined}>
      <input
        id={id}
        className="field-control"
        // Miejsce na jednostkę (ok. 9 px na znak), żeby wąskie pola makro mieściły np. „125,5”.
        style={suffix ? { paddingRight: 22 + suffix.length * 9 } : undefined}
        placeholder={placeholder ?? " "}
        aria-invalid={invalid || undefined}
        {...input}
      />
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {suffix && (
        <span className="field-suffix" aria-hidden="true">
          {suffix}
        </span>
      )}
    </div>
  );
}

export function TextAreaField({
  label,
  className = "",
  ...textarea
}: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={`field ${className}`}>
      <textarea id={id} className="field-control" {...textarea} />
      <label htmlFor={id} className="field-label">
        {label}
      </label>
    </div>
  );
}

export function SelectField({
  label,
  className = "",
  children,
  ...select
}: { label: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <div className={`field ${className}`}>
      <select id={id} className="field-control" {...select}>
        {children}
      </select>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-6 -translate-y-1/2 fill-ink-2"
      >
        <path d="M7 10l5 5 5-5z" />
      </svg>
    </div>
  );
}

/** Wybór jednej opcji: „segmented” (płeć) albo chipy (cel), na prawdziwych polach radio. */
export function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  variant,
}: {
  legend: string;
  name: string;
  options: { id: T; label: string }[];
  value: T | "";
  onChange: (value: T) => void;
  variant: "segmented" | "chips";
}) {
  const item = variant === "segmented" ? "segment" : "chip";
  return (
    <fieldset>
      <legend className={variant === "segmented" ? "sr-only" : "mb-3 text-base font-medium"}>{legend}</legend>
      <div className={variant === "segmented" ? "segmented" : "flex flex-wrap gap-2"}>
        {options.map((o) => (
          <label key={o.id} className={item}>
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            <Check size={18} className="check" aria-hidden="true" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-2xl bg-error-soft px-4 py-3 text-sm text-ink">
      {children}
    </p>
  );
}

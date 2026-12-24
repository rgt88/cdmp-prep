import { useEffect, useRef } from "react";

const TONE = {
  primary: "bg-petrol text-on-petrol hover:opacity-90",
  marker: "bg-marker text-[#10262b] hover:brightness-95",
  quiet: "border border-line bg-page text-ink hover:bg-panel",
  danger: "bg-bad text-page hover:opacity-90",
  frame: "border border-white/40 text-white hover:bg-white/10",
};

export function Button({ tone = "primary", className = "", icon: Icon, children, ...rest }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 font-semibold transition disabled:opacity-40 ${TONE[tone]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={18} aria-hidden="true" className="shrink-0" />}
      {children}
    </button>
  );
}

export function PageHead({ title, children }) {
  return (
    <header className="mb-7">
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      {children && <p className="mt-2 max-w-[65ch] text-muted">{children}</p>}
    </header>
  );
}

/** Pilihan tunggal bergaya segmen. options: [{ value, label }] */
export function Segmented({ label, value, onChange, options, className = "" }) {
  return (
    <div role="radiogroup" aria-label={label} className={`inline-flex flex-wrap gap-1 rounded-md bg-panel p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={`min-h-10 rounded px-3.5 py-1.5 font-semibold ${
            o.value === value ? "bg-petrol text-on-petrol" : "text-ink hover:bg-page"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-lg bg-page p-0 text-ink"
    >
      <div className="p-6">
        <h2 className="mb-3 text-2xl">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

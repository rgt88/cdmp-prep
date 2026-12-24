const two = (n) => String(n).padStart(2, "0");

export function clock(totalSec) {
  const s = Math.max(0, Math.round(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h ? `${h}:${two(m)}:${two(s % 60)}` : `${two(m)}:${two(s % 60)}`;
}

export const dateLabel = (ms, lang) =>
  new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "id-ID", { dateStyle: "medium", timeStyle: "short" }).format(ms);

export const pct = (x) => `${Math.round(x * 100)}%`;
export const LETTERS = ["A", "B", "C", "D"];

/** Satu angka desimal: 8,3 (id) atau 8.3 (en). */
export const oneDecimal = (x, lang) => x.toLocaleString(lang === "en" ? "en-GB" : "id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

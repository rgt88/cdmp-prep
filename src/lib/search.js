import { TOPICS } from "../data/topics.js";
import { CONTEXT } from "../data/contextDiagrams.js";
import { FLASHCARDS } from "../data/flashcards.js";

export const SECTIONS = {
  definition: ["Definisi", "Definition"],
  goals: ["Tujuan", "Goals"],
  inputs: ["Inputs", "Inputs"],
  activities: ["Activities", "Activities"],
  outputs: ["Deliverables", "Deliverables"],
  tools: ["Tools & Techniques", "Tools & Techniques"],
  metrics: ["Metrics", "Metrics"],
  roles: ["Roles", "Roles"],
  keyPoints: ["Poin kunci", "Key points"],
  terms: ["Istilah", "Terms"],
};

const both = (v) => (Array.isArray(v) ? v : [v, v]);
const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");

const INDEX = TOPICS.flatMap((t) => {
  const c = CONTEXT[t.id];
  const row = (section, text, title = null) => ({
    topic: t.id,
    section,
    title,
    text,
    hayTitle: norm(title ?? ""),
    hay: norm([title ?? "", ...both(text), t.name].join(" ")),
  });
  return [
    row("definition", c.definition, t.name),
    ...FLASHCARDS.filter((f) => f.topic === t.id).map((f) => row("terms", f.back, f.front)),
    ...c.keyPoints.map((p) => row("keyPoints", p)),
    ...c.goals.map((g) => row("goals", g)),
    ...c.activities.flatMap(([name, subs]) => [row("activities", name), ...subs.map((s) => row("activities", `${s} (${name})`))]),
    ...["inputs", "outputs", "tools", "metrics", "roles"].flatMap((s) => c[s].map((x) => row(s, x))),
  ];
});

export const tokensOf = (query) => norm(query).split(/\s+/).filter(Boolean);

/** Semua kata harus cocok. Kecocokan pada judul istilah dan awal kata naik ke atas. */
export function search(query, limit = 60) {
  const tokens = tokensOf(query);
  if (!tokens.length) return [];
  const score = (e) => {
    let s = 0;
    for (const k of tokens) {
      if (!e.hay.includes(k)) return 0;
      s += e.hayTitle.startsWith(k) ? 9 : e.hayTitle.includes(k) ? 6 : 1;
      if (` ${e.hay}`.includes(` ${k}`)) s += 1;
    }
    return s;
  };
  return INDEX.map((e, i) => ({ ...e, key: i, s: score(e) }))
    .filter((e) => e.s > 0)
    .sort((a, b) => b.s - a.s || a.key - b.key)
    .slice(0, limit);
}

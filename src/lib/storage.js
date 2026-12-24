import { QUESTION_BY_ID } from "../data/questions/index.js";
import { FLASHCARDS } from "../data/flashcards.js";
import { TOPIC_BY_ID } from "../data/topics.js";

const KEY = "cdmp-prep-v1";
const MAX_HISTORY = 60;

export const EMPTY = {
  v: 1,
  lang: "id",
  theme: "system",
  topicStatus: {}, // { topicId: "learning" | "done" }
  notes: {}, // { topicId: string }
  cards: {}, // { cardId: 0 belum hafal | 1 hafal }
  q: {}, // { questionId: { n, c, last } }
  quizzes: [], // [{ id, at, topic, score, total }]
  exams: [], // hasil simulasi, termasuk jawaban untuk ditinjau ulang
  active: null, // simulasi yang sedang berjalan
};

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const keep = (obj, ok) => (isObj(obj) ? Object.fromEntries(Object.entries(obj).filter(([k, v]) => ok(k, v))) : {});

const validItems = (items) =>
  Array.isArray(items) &&
  items.length > 0 &&
  items.every((it) => QUESTION_BY_ID[it?.id] && Array.isArray(it.perm) && [...it.perm].sort().join() === "0,1,2,3");
const validSession = (s) => isObj(s) && typeof s.id === "string" && isNum(s.at) && isNum(s.score) && isNum(s.total) && s.total > 0;
const validExam = (x) => validItems(x?.items) && isObj(x.answers) && isObj(x.flags) && isNum(x.minutes);

/** Menyaring data tersimpan/impor sehingga file rusak atau versi lama tidak membuat aplikasi gagal. */
export function sanitize(raw) {
  if (!isObj(raw) || raw.v !== 1) return null;
  const cardIds = new Set(FLASHCARDS.map((c) => c.id));
  return {
    ...EMPTY,
    lang: raw.lang === "en" ? "en" : "id",
    theme: ["light", "dark"].includes(raw.theme) ? raw.theme : "system",
    topicStatus: keep(raw.topicStatus, (k, v) => TOPIC_BY_ID[k] && ["learning", "done"].includes(v)),
    notes: keep(raw.notes, (k, v) => TOPIC_BY_ID[k] && typeof v === "string"),
    cards: keep(raw.cards, (k, v) => cardIds.has(k) && (v === 0 || v === 1)),
    q: keep(raw.q, (k, v) => QUESTION_BY_ID[k] && isObj(v) && isNum(v.n) && isNum(v.c) && (v.last === 0 || v.last === 1)),
    quizzes: (Array.isArray(raw.quizzes) ? raw.quizzes : []).filter(validSession).slice(-MAX_HISTORY),
    exams: (Array.isArray(raw.exams) ? raw.exams : [])
      .filter((x) => validSession(x) && validExam(x) && isObj(x.byTopic) && isNum(x.usedSec))
      .slice(-MAX_HISTORY),
    active: validExam(raw.active) && isNum(raw.active.endsAt) && isNum(raw.active.startedAt) && raw.active.items[raw.active.cur] ? raw.active : null,
  };
}

export function load() {
  try {
    return sanitize(JSON.parse(localStorage.getItem(KEY))) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Mengembalikan false bila browser menolak penyimpanan (mode privat atau kuota penuh). */
export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/** Simulasi yang sedang berjalan tidak ikut diekspor karena timernya terikat perangkat. */
export const toExport = (state) => JSON.stringify({ app: "cdmp-prep", exportedAt: new Date().toISOString(), ...state, active: null });

export function parseImport(text) {
  try {
    const raw = JSON.parse(text);
    return raw?.app === "cdmp-prep" ? sanitize(raw) : null;
  } catch {
    return null;
  }
}

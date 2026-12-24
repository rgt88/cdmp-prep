import { TOPICS } from "../data/topics.js";
import { QUESTIONS, questionsOf } from "../data/questions/index.js";

export const EXAM_SIZES = [25, 50, 100];
export const MINUTES_PER_100 = { standard: 90, esl: 110 };

/** Durasi proporsional: 100 soal = 90 (atau 110) menit. */
export const minutesFor = (size, mode) => (MINUTES_PER_100[mode] * size) / 100;

/** Membagi `size` soal ke 14 topik sesuai bobot (metode sisa terbesar). */
export function allocate(size) {
  const rows = TOPICS.map((t) => {
    const exact = (t.weight * size) / 100;
    return { id: t.id, weight: t.weight, n: Math.floor(exact), rest: exact % 1 };
  });
  let left = size - rows.reduce((a, r) => a + r.n, 0);
  const order = [...rows].sort((a, b) => b.rest - a.rest || b.weight - a.weight);
  for (const r of order) {
    if (left-- <= 0) break;
    r.n += 1;
  }
  return Object.fromEntries(rows.map((r) => [r.id, r.n]));
}

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Item siap tampil: ID soal + urutan opsi yang sudah diacak. */
export const toItem = (q) => ({ id: q.id, perm: shuffle([0, 1, 2, 3]) });

/** Mendahulukan soal yang paling jarang dikerjakan, sisanya acak. */
const pickFresh = (pool, n, stats) =>
  shuffle(pool)
    .sort((a, b) => (stats[a.id]?.n ?? 0) - (stats[b.id]?.n ?? 0))
    .slice(0, n);

export function buildExam(size, mode, stats) {
  const plan = allocate(size);
  const picked = TOPICS.flatMap((t) => pickFresh(questionsOf(t.id), plan[t.id], stats));
  const now = Date.now();
  const minutes = minutesFor(size, mode);
  return {
    id: `x${now.toString(36)}`,
    size,
    mode,
    minutes,
    startedAt: now,
    endsAt: now + minutes * 60000,
    items: shuffle(picked).map(toItem),
    answers: {},
    flags: {},
    cur: 0,
  };
}

export const buildTopicQuiz = (topicId, n, stats) => shuffle(pickFresh(questionsOf(topicId), n, stats)).map(toItem);

export const mistakesOf = (stats) => QUESTIONS.filter((q) => stats[q.id]?.last === 0);
export const buildMistakeQuiz = (stats, n = 10) => shuffle(mistakesOf(stats)).slice(0, n).map(toItem);

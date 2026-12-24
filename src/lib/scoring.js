import { TOPICS } from "../data/topics.js";
import { QUESTIONS, QUESTION_BY_ID, questionsOf } from "../data/questions/index.js";
import { FLASHCARDS } from "../data/flashcards.js";

export const LEVELS = [
  { id: "master", name: "Master", min: 80 },
  { id: "practitioner", name: "Practitioner", min: 70 },
  { id: "associate", name: "Associate", min: 60 },
];
export const levelFor = (score) => LEVELS.find((l) => score >= l.min) ?? null;

/** Peluang benar bila menebak 1 dari 4 opsi. */
const GUESS = 0.25;
export const MIN_ANSWERED = 20;

/**
 * Penguasaan per topik dari jawaban TERAKHIR tiap soal, dihaluskan ke arah peluang menebak
 * supaya 2 jawaban benar tidak langsung terbaca 100%.
 */
export function topicStats(state) {
  return TOPICS.map((t) => {
    const seen = questionsOf(t.id).filter((q) => state.q[q.id]);
    const correct = seen.filter((q) => state.q[q.id].last === 1).length;
    const mastery = seen.length ? (correct + 2 * GUESS) / (seen.length + 2) : null;
    return { ...t, seen: seen.length, correct, mastery, gain: t.weight * (1 - (mastery ?? GUESS)) };
  });
}

/** Tiga topik dengan potensi tambahan poin terbesar. */
export const priorities = (stats) => [...stats].sort((a, b) => b.gain - a.gain).slice(0, 3);

export function readiness(state) {
  const stats = topicStats(state);
  const answered = stats.reduce((a, t) => a + t.seen, 0);
  const predicted = Math.round(stats.reduce((a, t) => a + t.weight * (t.mastery ?? GUESS), 0));

  const done = TOPICS.filter((t) => state.topicStatus[t.id] === "done").length;
  const cards = FLASHCARDS.filter((c) => state.cards[c.id] === 1).length;
  const progress = Math.round(
    100 * (0.4 * (done / TOPICS.length) + 0.4 * (answered / QUESTIONS.length) + 0.2 * (cards / FLASHCARDS.length)),
  );

  const sessions = [...state.quizzes, ...state.exams];
  const average = sessions.length
    ? Math.round(sessions.reduce((a, s) => a + (100 * s.score) / s.total, 0) / sessions.length)
    : null;

  return {
    stats,
    answered,
    predicted: answered >= MIN_ANSWERED ? predicted : null,
    progress,
    average,
    sessions: sessions.length,
    done,
    cards,
  };
}

/** Menilai simulasi. Opsi indeks 0 pada data selalu jawaban benar. */
export function gradeExam(exam) {
  const byTopic = {};
  let score = 0;
  exam.items.forEach((it, i) => {
    const topic = QUESTION_BY_ID[it.id].topic;
    const row = (byTopic[topic] ??= { c: 0, n: 0 });
    row.n += 1;
    if (exam.answers[i] === 0) {
      row.c += 1;
      score += 1;
    }
  });
  return { score, total: exam.items.length, byTopic };
}

// Memeriksa integritas konten: bobot = 100, format soal, ID unik, cakupan tiap topik.
import { TOPICS, TOPIC_BY_ID } from "../src/data/topics.js";
import { CONTEXT } from "../src/data/contextDiagrams.js";
import { QUESTIONS } from "../src/data/questions/index.js";
import { FLASHCARDS } from "../src/data/flashcards.js";
import { allocate } from "../src/lib/exam.js";

const errors = [];
const assert = (ok, msg) => ok || errors.push(msg);
const isPair = (v) => Array.isArray(v) && v.length === 2 && v.every((s) => typeof s === "string" && s.trim());
const isText = (v) => (typeof v === "string" && v.trim()) || isPair(v);
const both = (v) => (Array.isArray(v) ? v : [v, v]);

assert(TOPICS.length === 14, "Harus ada 14 topik");
const total = TOPICS.reduce((a, t) => a + t.weight, 0);
assert(total === 100, `Total bobot ${total}, seharusnya 100`);

const ids = new Set();
for (const q of QUESTIONS) {
  assert(!ids.has(q.id), `ID ganda: ${q.id}`);
  ids.add(q.id);
  assert(TOPIC_BY_ID[q.topic], `${q.id}: topik tidak dikenal`);
  assert(["def", "case", "ctx"].includes(q.kind), `${q.id}: kind tidak valid`);
  assert(isPair(q.q), `${q.id}: teks soal harus [id, en]`);
  assert(q.o.length === 4, `${q.id}: harus 4 opsi`);
  for (const o of q.o) assert(o.length === 3 && isText(o[0]) && o[1]?.trim() && o[2]?.trim(), `${q.id}: opsi/pembahasan tidak lengkap`);
  for (const l of [0, 1]) assert(new Set(q.o.map((o) => both(o[0])[l].toLowerCase())).size === 4, `${q.id}: ada opsi kembar`);
}

const cardIds = new Set(FLASHCARDS.map((c) => c.id));
assert(cardIds.size === FLASHCARDS.length, "ID flashcard ganda");

console.log("Topik".padEnd(44), "Bobot  Soal  Kartu");
for (const t of TOPICS) {
  const n = QUESTIONS.filter((q) => q.topic === t.id).length;
  const c = FLASHCARDS.filter((f) => f.topic === t.id).length;
  assert(n >= Math.max(5, t.weight), `${t.name}: soal (${n}) kurang dari kebutuhan simulator`);
  assert(c > 0, `${t.name}: belum ada flashcard`);
  assert(CONTEXT[t.id], `${t.name}: context diagram belum ada`);
  console.log(t.name.padEnd(44), String(t.weight).padStart(4) + "%", String(n).padStart(5), String(c).padStart(6));
}
for (const size of [25, 50, 100]) {
  const sum = Object.values(allocate(size)).reduce((a, b) => a + b, 0);
  assert(sum === size, `Alokasi ${size} soal menghasilkan ${sum}`);
}
const longest = QUESTIONS.filter((q) => {
  const len = q.o.map((o) => both(o[0])[0].length);
  return len[0] > Math.max(...len.slice(1));
}).length;
console.log(`\n${QUESTIONS.length} soal, ${FLASHCARDS.length} flashcard. Jawaban benar = opsi terpanjang pada ${Math.round((longest / QUESTIONS.length) * 100)}% soal.`);

if (errors.length) {
  console.error("\nMasalah:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("Konten valid.");

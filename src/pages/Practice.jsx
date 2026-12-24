import { Layers, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, PageHead } from "../components/ui.jsx";
import TopicBars from "../components/TopicBars.jsx";
import { topicStats, priorities } from "../lib/scoring.js";
import { mistakesOf } from "../lib/exam.js";
import { FLASHCARDS } from "../data/flashcards.js";
import { questionsOf } from "../data/questions/index.js";
import { go } from "../lib/router.js";

export default function Practice() {
  const { state, t } = useApp();
  const stats = topicStats(state);
  const weak = new Set(stats.some((s) => s.seen) ? priorities(stats).map((s) => s.id) : []);
  const known = FLASHCARDS.filter((c) => state.cards[c.id] === 1).length;
  const wrong = mistakesOf(state.q).length;

  return (
    <Page>
      <PageHead title={t("Latihan", "Practice")}>
        {t(
          "Kuis pendek dengan pembahasan langsung, dan flashcard untuk istilah yang sering tertukar.",
          "Short quizzes with instant explanations, and flashcards for terms that are easy to mix up.",
        )}
      </PageHead>

      <div className="grid gap-3 md:grid-cols-2">
        <section className="flex flex-col items-start rounded-md bg-frame p-5 text-white">
          <h2 className="text-2xl">Flashcard</h2>
          <p className="mt-1 mb-4 flex-1 text-white/90">
            {t(`${known} dari ${FLASHCARDS.length} kartu sudah hafal.`, `${known} of ${FLASHCARDS.length} cards memorized.`)}
          </p>
          <Button tone="marker" icon={Layers} onClick={() => go("cards")}>
            {t("Buka flashcard", "Open flashcards")}
          </Button>
        </section>
        <section className="flex flex-col items-start rounded-md bg-panel p-5">
          <h2 className="text-2xl">{t("Ulangi yang salah", "Retry your mistakes")}</h2>
          <p className="mt-1 mb-4 flex-1 text-muted">
            {wrong
              ? t(`${wrong} soal terakhir kali dijawab salah, dari kuis maupun simulasi.`, `${wrong} questions were last answered wrong, in quizzes or mock exams.`)
              : t("Belum ada soal yang salah. Soal yang keliru akan terkumpul di sini.", "No mistakes yet. Questions you miss will collect here.")}
          </p>
          <Button icon={RotateCcw} disabled={!wrong} onClick={() => go("quiz-mistakes")}>
            {t("Latih soal yang salah", "Practice mistakes")}
          </Button>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl">{t("Kuis per topik", "Quiz by topic")}</h2>
        <TopicBars
          rows={stats.map((s) => ({
            id: s.id,
            name: s.name,
            value: s.mastery,
            weak: weak.has(s.id),
            note: t(`${s.seen}/${questionsOf(s.id).length} soal pernah dikerjakan`, `${s.seen}/${questionsOf(s.id).length} questions tried`),
          }))}
          renderAction={(row) => (
            <Button tone={row.weak ? "primary" : "quiet"} onClick={() => go(`quiz-${row.id}`)} aria-label={`${t("Mulai kuis", "Start quiz")} ${row.name}`}>
              {t("Mulai", "Start")}
            </Button>
          )}
        />
      </section>
    </Page>
  );
}

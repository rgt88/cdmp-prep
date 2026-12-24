import { useState } from "react";
import { ArrowRight, BookOpen, ChevronLeft, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button } from "../components/ui.jsx";
import OptionList from "../components/OptionList.jsx";
import { TOPIC_BY_ID } from "../data/topics.js";
import { KIND_LABEL, QUESTION_BY_ID, questionsOf } from "../data/questions/index.js";
import { buildMistakeQuiz, buildTopicQuiz, mistakesOf } from "../lib/exam.js";
import { useKeys } from "../lib/useKeys.js";
import { go } from "../lib/router.js";

export default function Quiz({ topicId }) {
  const { state, t, tx, recordAnswer, recordQuiz } = useApp();
  const mistakes = topicId === "mistakes";
  const [items, setItems] = useState(null);
  const [cur, setCur] = useState(0);
  const [answers, setAnswers] = useState([]);

  const available = mistakes ? mistakesOf(state.q).length : questionsOf(topicId).length;
  const title = mistakes ? t("Ulangi yang salah", "Retry your mistakes") : TOPIC_BY_ID[topicId].name;

  const start = (n) => {
    setItems(mistakes ? buildMistakeQuiz(state.q, n) : buildTopicQuiz(topicId, n, state.q));
    setCur(0);
    setAnswers([]);
  };

  const item = items?.[cur];
  const chosen = answers[cur];
  const finished = items && cur >= items.length;
  const score = answers.filter((a) => a === 0).length;

  const choose = (orig) => {
    if (!item || chosen !== undefined) return;
    setAnswers((a) => [...a, orig]);
    recordAnswer(item.id, orig === 0);
  };
  const advance = () => {
    if (chosen === undefined) return;
    if (cur + 1 === items.length) recordQuiz(topicId, score, items.length);
    setCur(cur + 1);
    window.scrollTo(0, 0);
  };

  useKeys((e) => {
    if (!item) return;
    const i = "abcd".indexOf(e.key.toLowerCase());
    const n = i >= 0 ? i : "1234".indexOf(e.key);
    if (n >= 0) choose(item.perm[n]);
    if (e.key === "Enter" && chosen !== undefined && e.target.tagName !== "BUTTON" && e.target.tagName !== "A") advance();
  });

  const back = (
    <a href="#practice" className="inline-flex min-h-11 items-center gap-1 font-semibold text-petrol">
      <ChevronLeft size={18} aria-hidden="true" /> {t("Semua latihan", "All practice")}
    </a>
  );

  if (!items) {
    const sizes = available <= 5 ? [available] : available <= 10 ? [5, available] : [5, 10];
    return (
      <Page className="max-w-[46rem]!">
        {back}
        <h1 className="mt-1 mb-3 text-3xl sm:text-4xl">{title}</h1>
        {available === 0 ? (
          <p className="text-muted">{t("Tidak ada soal yang perlu diulang. Kerjakan kuis atau simulasi dulu.", "Nothing to retry. Take a quiz or mock exam first.")}</p>
        ) : (
          <>
            <p className="mb-6 text-muted">
              {t(
                "Pembahasan muncul setelah tiap jawaban, termasuk alasan opsi lain salah. Soal yang belum pernah dikerjakan didahulukan.",
                "Explanations appear after each answer, including why the other options are wrong. Questions you have not tried come first.",
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              {sizes.map((n) => (
                <Button key={n} onClick={() => start(n)}>
                  {t(`Mulai ${n} soal`, `Start ${n} questions`)}
                </Button>
              ))}
            </div>
          </>
        )}
      </Page>
    );
  }

  if (finished) {
    return (
      <Page className="max-w-[46rem]!">
        {back}
        <h1 className="mt-1 text-3xl sm:text-4xl">
          {t(`${score} dari ${items.length} benar`, `${score} of ${items.length} correct`)}
        </h1>
        <p className="mt-2 mb-6 text-muted">{title}</p>
        <ul className="mb-7 divide-y divide-line border-y border-line">
          {items.map((it, i) => (
            <li key={it.id} className="flex gap-3 py-3">
              <span className={`w-14 shrink-0 font-bold ${answers[i] === 0 ? "text-ok" : "text-bad"}`}>{answers[i] === 0 ? t("Benar", "Right") : t("Salah", "Wrong")}</span>
              <span>{tx(QUESTION_BY_ID[it.id].q)}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button icon={RotateCcw} onClick={() => setItems(null)}>
            {t("Kuis lagi", "Another quiz")}
          </Button>
          {!mistakes && (
            <Button tone="quiet" icon={BookOpen} onClick={() => go(`topic-${topicId}`)}>
              {t("Baca materinya", "Read the material")}
            </Button>
          )}
        </div>
      </Page>
    );
  }

  const q = QUESTION_BY_ID[item.id];
  return (
    <Page className="max-w-[46rem]!">
      {back}
      <p className="mt-1 text-muted">
        {title}, {t("soal", "question")} {cur + 1} {t("dari", "of")} {items.length}
      </p>
      <div className="mt-2 mb-6 h-1.5 rounded-full bg-panel">
        <div className="h-full rounded-full bg-petrol transition-[width]" style={{ width: `${((cur + (chosen !== undefined ? 1 : 0)) / items.length) * 100}%` }} />
      </div>
      <p className="mb-1 text-[15px] text-muted">
        {tx(KIND_LABEL[q.kind])}
        {mistakes && `, ${TOPIC_BY_ID[q.topic].name}`}
      </p>
      <h1 className="mb-5 font-sans! text-xl! leading-snug! sm:text-2xl!">{tx(q.q)}</h1>
      <OptionList question={q} perm={item.perm} chosen={chosen} reveal={chosen !== undefined} onChoose={choose} />
      {chosen !== undefined && (
        <div className="mt-6 flex flex-wrap items-center gap-4" role="status">
          <Button icon={ArrowRight} onClick={advance}>
            {cur + 1 === items.length ? t("Lihat hasil", "See results") : t("Soal berikutnya", "Next question")}
          </Button>
          <span className={`font-bold ${chosen === 0 ? "text-ok" : "text-bad"}`}>{chosen === 0 ? t("Benar", "Correct") : t("Belum tepat", "Not quite")}</span>
        </div>
      )}
    </Page>
  );
}

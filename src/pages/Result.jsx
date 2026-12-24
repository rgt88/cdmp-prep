import { useState } from "react";
import { Flag, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, Segmented } from "../components/ui.jsx";
import LevelScale from "../components/LevelScale.jsx";
import OptionList from "../components/OptionList.jsx";
import TopicBars from "../components/TopicBars.jsx";
import { TOPICS, TOPIC_BY_ID } from "../data/topics.js";
import { QUESTION_BY_ID } from "../data/questions/index.js";
import { levelFor } from "../lib/scoring.js";
import { clock, dateLabel } from "../lib/format.js";
import { go } from "../lib/router.js";

const STATUS = {
  right: { label: ["Benar", "Right"], tone: "text-ok" },
  wrong: { label: ["Salah", "Wrong"], tone: "text-bad" },
  blank: { label: ["Kosong", "Blank"], tone: "text-muted" },
};

export default function Result({ id }) {
  const { state, t, tx } = useApp();
  const [filter, setFilter] = useState("all");
  const exam = state.exams.find((x) => x.id === id);

  if (!exam) {
    return (
      <Page>
        <h1 className="mb-3 text-3xl">{t("Hasil simulasi tidak ditemukan", "Mock exam result not found")}</h1>
        <p className="mb-5 text-muted">{t("Hasil ini mungkin tersimpan di browser lain.", "It may be stored in another browser.")}</p>
        <Button onClick={() => go("mock")}>{t("Buka simulasi", "Open mock exams")}</Button>
      </Page>
    );
  }

  const score = Math.round((100 * exam.score) / exam.total);
  const level = levelFor(score);
  const rows = exam.items.map((it, i) => {
    const a = exam.answers[i];
    return { ...it, i, chosen: a, flagged: Boolean(exam.flags[i]), status: a === undefined ? "blank" : a === 0 ? "right" : "wrong" };
  });
  const count = (f) => (f === "all" ? rows.length : f === "flag" ? rows.filter((r) => r.flagged).length : rows.filter((r) => r.status === f).length);
  const shown = rows.filter((r) => filter === "all" || (filter === "flag" ? r.flagged : r.status === filter));

  const topics = TOPICS.filter((x) => exam.byTopic[x.id])
    .map((x) => {
      const { c, n } = exam.byTopic[x.id];
      return { id: x.id, name: x.name, value: c / n, weak: c / n < 0.6, lost: n - c, note: t(`${c} dari ${n} benar`, `${c} of ${n} correct`) };
    })
    .sort((a, b) => b.lost - a.lost || a.value - b.value);

  return (
    <>
      <section className="on-frame bg-frame text-white">
        <div className="mx-auto max-w-[68rem] px-4 py-9 sm:px-8">
          <h1 className="text-4xl sm:text-5xl">
            {score}%, {level ? t(`setara ${level.name}`, `${level.name} level`) : t("belum lulus", "not passed yet")}
          </h1>
          <p className="mt-2 text-white/90">
            {t(`${exam.score} dari ${exam.total} benar`, `${exam.score} of ${exam.total} correct`)}, {t("waktu", "time")} {clock(exam.usedSec)} {t("dari", "of")}{" "}
            {clock(exam.minutes * 60)}, {dateLabel(exam.at, state.lang)}
          </p>
          <div className="mt-6 max-w-xl">
            <LevelScale score={score} />
          </div>
          {level && level.id !== "associate" && (
            <p className="mt-4 max-w-[60ch] text-[15px] text-white/85">
              {t(
                `Untuk sertifikat ${level.name}, dua ujian spesialis juga harus mencapai ${level.min}%.`,
                `The ${level.name} certificate also needs two specialist exams at ${level.min}%.`,
              )}
            </p>
          )}
          <Button tone="marker" icon={RotateCcw} className="mt-6" onClick={() => go("mock")}>
            {t("Simulasi baru", "New mock exam")}
          </Button>
        </div>
      </section>

      <Page>
        <section>
          <h2 className="mb-4 text-2xl sm:text-3xl">{t("Skor per topik", "Score by topic")}</h2>
          <TopicBars
            rows={topics}
            renderAction={(r) => (
              <Button tone="quiet" onClick={() => go(`topic-${r.id}`)} aria-label={`${t("Materi", "Material")} ${r.name}`}>
                {t("Materi", "Material")}
              </Button>
            )}
          />
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl sm:text-3xl">{t("Pembahasan", "Explanations")}</h2>
          <Segmented
            label={t("Saring soal", "Filter questions")}
            value={filter}
            onChange={setFilter}
            className="mb-5"
            options={[
              { value: "all", label: `${t("Semua", "All")} ${count("all")}` },
              { value: "wrong", label: `${t("Salah", "Wrong")} ${count("wrong")}` },
              { value: "blank", label: `${t("Kosong", "Blank")} ${count("blank")}` },
              { value: "flag", label: `${t("Ditandai", "Flagged")} ${count("flag")}` },
            ]}
          />
          {shown.length === 0 && <p className="text-muted">{t("Tidak ada soal di kelompok ini.", "No questions in this group.")}</p>}
          <ul className="divide-y divide-line border-y border-line">
            {shown.map((r) => {
              const q = QUESTION_BY_ID[r.id];
              return (
                <li key={r.id}>
                  <details>
                    <summary className="grid list-none grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-3 py-4 hover:bg-panel [&::-webkit-details-marker]:hidden">
                      <span className="font-head text-xl leading-7 font-bold">{r.i + 1}</span>
                      <span className="min-w-0">
                        <span className="font-semibold">{tx(q.q)}</span>
                        <span className="mt-0.5 flex items-center gap-2 text-[15px] text-muted">
                          {TOPIC_BY_ID[q.topic].name}
                          {r.flagged && <Flag size={14} role="img" aria-label={t("Ditandai", "Flagged")} />}
                        </span>
                      </span>
                      <span className={`font-bold ${STATUS[r.status].tone}`}>{tx(STATUS[r.status].label)}</span>
                    </summary>
                    <div className="pb-5 sm:pl-12">
                      <OptionList question={q} perm={r.perm} chosen={r.chosen} reveal />
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </section>
      </Page>
    </>
  );
}

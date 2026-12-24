import { ArrowRight, Timer } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button } from "../components/ui.jsx";
import ExamWheel from "../components/ExamWheel.jsx";
import LevelScale from "../components/LevelScale.jsx";
import TopicBars from "../components/TopicBars.jsx";
import { MIN_ANSWERED, levelFor, priorities, readiness } from "../lib/scoring.js";
import { dateLabel, oneDecimal } from "../lib/format.js";
import { go } from "../lib/router.js";

function Fact({ value, label, detail }) {
  return (
    <div>
      <dt className="text-[15px] text-white/85">{label}</dt>
      <dd>
        <span className="block font-head text-3xl font-bold lining-nums tabular-nums">{value}</span>
        <span className="text-[15px] text-white/80">{detail}</span>
      </dd>
    </div>
  );
}

export default function Dashboard() {
  const { state, t } = useApp();
  const r = readiness(state);
  const level = r.predicted === null ? null : levelFor(r.predicted);
  const fresh = r.answered === 0;
  const top = priorities(r.stats);
  const weak = new Set(fresh ? [] : top.map((s) => s.id));
  const sorted = [...r.stats].sort((a, b) => b.gain - a.gain);

  const headline = fresh
    ? t("Ukur dulu titik awal Anda", "Find your starting point")
    : r.predicted === null
      ? t(`${MIN_ANSWERED - r.answered} soal lagi untuk prediksi skor`, `${MIN_ANSWERED - r.answered} more questions for a score prediction`)
      : level
        ? t(`Anda di jalur ${level.name}`, `You are on track for ${level.name}`)
        : t(`${60 - r.predicted} poin lagi menuju Associate`, `${60 - r.predicted} points to go for Associate`);

  const blurb = fresh
    ? t(
        "Kerjakan simulasi 25 soal (sekitar 22 menit). Hasilnya langsung mengisi roda ini dan menunjukkan topik yang perlu didahulukan.",
        "Take a 25-question mock exam (about 22 minutes). The result fills this wheel and shows which topics to tackle first.",
      )
    : t(
        "Prediksi memakai jawaban terakhir Anda di tiap soal, dikalikan bobot ujian. Topik yang belum diuji dihitung 25%, setara menebak.",
        "The prediction uses your latest answer to each question, multiplied by exam weight. Untested topics count as 25%, the same as guessing.",
      );

  const history = [...state.exams].reverse().slice(0, 6);

  return (
    <>
      <section className="on-frame overflow-hidden bg-frame text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-x-8 gap-y-8 px-4 py-8 sm:px-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <div>
            <h1 className="text-4xl sm:text-5xl">{headline}</h1>
            <p className="mt-3 max-w-[55ch] text-white/90">{blurb}</p>
            <div className="mt-6 max-w-lg">
              <LevelScale score={r.predicted} />
            </div>
            <dl className="mt-7 grid max-w-lg grid-cols-2 gap-6">
              <Fact
                value={`${r.progress}%`}
                label={t("Progres belajar", "Study progress")}
                detail={t(`${r.done}/14 materi, ${r.answered} soal, ${r.cards} kartu`, `${r.done}/14 topics, ${r.answered} questions, ${r.cards} cards`)}
              />
              <Fact
                value={r.average === null ? "–" : `${r.average}%`}
                label={t("Rata-rata latihan", "Practice average")}
                detail={r.sessions ? t(`dari ${r.sessions} sesi`, `over ${r.sessions} sessions`) : t("belum ada sesi", "no sessions yet")}
              />
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button tone="marker" icon={Timer} onClick={() => go("mock")}>
                {fresh ? t("Pilih simulasi", "Choose a mock exam") : t("Simulasi baru", "New mock exam")}
              </Button>
              <Button tone="frame" icon={ArrowRight} onClick={() => go(fresh ? "study" : `quiz-${top[0].id}`)}>
                {fresh ? t("Mulai dari materi", "Start with the material") : t(`Latih ${top[0].short}`, `Practice ${top[0].short}`)}
              </Button>
            </div>
          </div>
          <ExamWheel
            stats={r.stats}
            weak={weak}
            center={{
              value: r.predicted === null ? "–" : `${r.predicted}%`,
              label: t("prediksi skor", "predicted score"),
            }}
          />
        </div>
      </section>

      <Page className="max-w-[80rem]!">
        <section>
          <h2 className="text-2xl sm:text-3xl">{t("Belajar yang paling banyak menambah poin", "Study what adds the most points")}</h2>
          <p className="mt-2 mb-5 max-w-[65ch] text-muted">
            {t(
              "Diurutkan menurut poin ujian yang masih bisa diraih: bobot topik dikali bagian yang belum dikuasai.",
              "Sorted by exam points still available: topic weight times the part not yet mastered.",
            )}
          </p>
          <TopicBars
            rows={sorted.map((s) => ({
              id: s.id,
              name: s.name,
              value: s.mastery,
              weak: weak.has(s.id),
              note: `${weak.has(s.id) ? `${t("Prioritas", "Priority")}. ` : ""}${t("Bobot", "Weight")} ${s.weight}%, ${t("potensi", "up to")} +${oneDecimal(s.gain, state.lang)} ${t("poin", "points")}`,
            }))}
            renderAction={(row) => (
              <Button tone="quiet" onClick={() => go(`quiz-${row.id}`)} aria-label={`${t("Kuis", "Quiz")} ${row.name}`}>
                {t("Kuis", "Quiz")}
              </Button>
            )}
          />
        </section>

        {history.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-2xl sm:text-3xl">{t("Riwayat simulasi", "Mock exam history")}</h2>
            <ul className="divide-y divide-line border-y border-line">
              {history.map((x) => {
                const score = Math.round((100 * x.score) / x.total);
                return (
                  <li key={x.id}>
                    <a href={`#result-${x.id}`} className="flex min-h-14 items-center gap-4 py-2 hover:bg-panel">
                      <span className="w-16 font-head text-2xl font-bold lining-nums tabular-nums">{score}%</span>
                      <span className="min-w-0 flex-1">
                        <span className="font-semibold">{levelFor(score)?.name ?? t("Belum lulus", "Not passed")}</span>
                        <span className="block text-[15px] text-muted">
                          {x.total} {t("soal", "questions")}, {dateLabel(x.at, state.lang)}
                        </span>
                      </span>
                      <span className="font-semibold text-petrol underline">{t("Tinjau", "Review")}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </Page>
    </>
  );
}

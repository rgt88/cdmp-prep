import { useState } from "react";
import { ChevronLeft, ChevronRight, Flag, Grid3x3, Search } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Button, Dialog } from "../components/ui.jsx";
import OptionList from "../components/OptionList.jsx";
import { QUESTION_BY_ID } from "../data/questions/index.js";
import { useNow } from "../lib/useNow.js";
import { useKeys } from "../lib/useKeys.js";
import { clock } from "../lib/format.js";
import { go } from "../lib/router.js";

function Grid({ exam, onPick }) {
  const { t } = useApp();
  return (
    <>
      <ol className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1.5 lg:grid-cols-10 lg:gap-1">
        {exam.items.map((it, i) => {
          const answered = exam.answers[i] !== undefined;
          const flagged = Boolean(exam.flags[i]);
          const here = i === exam.cur;
          return (
            <li key={it.id}>
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-current={here ? "step" : undefined}
                aria-label={`${t("Soal", "Question")} ${i + 1}, ${answered ? t("dijawab", "answered") : t("belum dijawab", "unanswered")}${flagged ? `, ${t("ditandai", "flagged")}` : ""}`}
                className={`relative h-11 w-full rounded border font-semibold lining-nums tabular-nums lg:h-8 lg:text-[14px] ${
                  answered ? "border-petrol bg-petrol text-on-petrol" : "border-line bg-page text-ink"
                } ${here ? "ring-3 ring-ink ring-offset-1 ring-offset-page" : ""}`}
              >
                {i + 1}
                {flagged && (
                  <span className="absolute -top-1 -right-1 grid size-4.5 place-items-center rounded-sm bg-marker text-[#10262b]">
                    <Flag size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm bg-petrol" /> {t("Dijawab", "Answered")}
        </li>
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border" /> {t("Belum dijawab", "Unanswered")}
        </li>
        <li className="flex items-center gap-2">
          <span className="grid size-4 place-items-center rounded-sm bg-marker text-[#10262b]">
            <Flag size={10} strokeWidth={3} aria-hidden="true" />
          </span>
          {t("Ditandai", "Flagged")}
        </li>
      </ul>
    </>
  );
}

export default function Exam() {
  const { state, t, tx, patchExam, finishExam } = useApp();
  const exam = state.active;
  const now = useNow();
  const [sheet, setSheet] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const left = Math.max(0, (exam.endsAt - now) / 1000);
  const low = left <= 5 * 60;
  const { cur, items } = exam;
  const item = items[cur];
  const q = QUESTION_BY_ID[item.id];
  const total = items.length;
  const answered = Object.keys(exam.answers).length;
  const flagged = Object.values(exam.flags).filter(Boolean).length;

  const jump = (i) => {
    if (i < 0 || i >= total) return;
    patchExam(() => ({ cur: i }));
    setSheet(false);
    window.scrollTo(0, 0);
  };
  const choose = (orig) =>
    patchExam((x) => {
      const answers = { ...x.answers };
      if (answers[x.cur] === orig) delete answers[x.cur];
      else answers[x.cur] = orig;
      return { answers };
    });
  const flag = () => patchExam((x) => ({ flags: { ...x.flags, [x.cur]: !x.flags[x.cur] } }));

  useKeys((e) => {
    const k = e.key.toLowerCase();
    const n = Math.max("abcd".indexOf(k), "1234".indexOf(k));
    if (n >= 0) choose(item.perm[n]);
    else if (k === "f") flag();
    else if (k === "arrowright") jump(cur + 1);
    else if (k === "arrowleft") jump(cur - 1);
  });

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="on-frame sticky top-0 z-10 bg-frame pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto flex max-w-[76rem] items-center gap-3 px-4 py-2.5 sm:px-8">
          <div role="timer" aria-label={t("Sisa waktu", "Time left")} className={`rounded px-2.5 py-1 font-head text-2xl font-bold lining-nums tabular-nums ${low ? "bg-coral text-[#10262b]" : ""}`}>
            {clock(left)}
          </div>
          <span className="text-[15px] text-white/90">
            {answered}/{total} {t("dijawab", "answered")}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => go("search")}
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold hover:bg-white/10"
              aria-label={t("Cari di materi, simulasi tetap berjalan", "Search the material, the timer keeps running")}
            >
              <Search size={18} aria-hidden="true" />
              <span className="hidden sm:inline">{t("Cari di materi", "Search material")}</span>
            </button>
            <Button tone="marker" onClick={() => setConfirm(true)}>
              {t("Kumpulkan", "Submit")}
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[76rem] flex-1 gap-10 px-4 py-6 pb-28 sm:px-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:pb-10">
        <section aria-live="polite">
          <p className="mb-2 flex items-center gap-3 font-semibold text-muted">
            {t("Soal", "Question")} {cur + 1} {t("dari", "of")} {total}
            {exam.flags[cur] && (
              <span className="inline-flex items-center gap-1.5 rounded bg-marker px-2 py-0.5 text-[15px] text-[#10262b]">
                <Flag size={14} aria-hidden="true" /> {t("Ditandai", "Flagged")}
              </span>
            )}
          </p>
          <h1 className="mb-5 font-sans! text-xl! leading-snug! sm:text-2xl!">{tx(q.q)}</h1>
          <OptionList question={q} perm={item.perm} chosen={exam.answers[cur]} onChoose={choose} />

          <div className="mt-6 hidden items-center gap-3 lg:flex">
            <Button tone="quiet" icon={ChevronLeft} disabled={cur === 0} onClick={() => jump(cur - 1)}>
              {t("Sebelumnya", "Previous")}
            </Button>
            <Button tone="quiet" icon={Flag} aria-pressed={Boolean(exam.flags[cur])} onClick={flag}>
              {exam.flags[cur] ? t("Hapus tanda", "Remove flag") : t("Tandai", "Flag")}
            </Button>
            {cur + 1 < total ? (
              <Button className="ml-auto" onClick={() => jump(cur + 1)}>
                {t("Berikutnya", "Next")} <ChevronRight size={18} aria-hidden="true" />
              </Button>
            ) : (
              <Button className="ml-auto" onClick={() => setConfirm(true)}>
                {t("Kumpulkan", "Submit")}
              </Button>
            )}
          </div>
          <p className="mt-4 hidden text-[15px] text-muted lg:block">
            {t("Keyboard: A–D menjawab, F menandai, panah kiri/kanan berpindah soal.", "Keyboard: A–D to answer, F to flag, left/right arrows to move.")}
          </p>
        </section>

        <aside className="sticky top-20 hidden self-start lg:block">
          <h2 className="mb-3 text-xl">{t("Navigasi soal", "Question navigator")}</h2>
          <Grid exam={exam} onPick={jump} />
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-[1fr_1fr_1fr_1.4fr] gap-2 border-t bg-page px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] lg:hidden">
        <Button tone="quiet" className="px-2!" disabled={cur === 0} onClick={() => jump(cur - 1)} aria-label={t("Soal sebelumnya", "Previous question")}>
          <ChevronLeft size={20} aria-hidden="true" />
        </Button>
        <Button
          tone={exam.flags[cur] ? "marker" : "quiet"}
          className="px-2!"
          onClick={flag}
          aria-pressed={Boolean(exam.flags[cur])}
          aria-label={exam.flags[cur] ? t("Hapus tanda", "Remove flag") : t("Tandai soal ini", "Flag this question")}
        >
          <Flag size={20} aria-hidden="true" />
        </Button>
        <Button tone="quiet" className="px-2!" onClick={() => setSheet(true)} aria-label={t("Daftar soal", "Question list")}>
          <Grid3x3 size={20} aria-hidden="true" />
        </Button>
        {cur + 1 < total ? (
          <Button className="px-2!" onClick={() => jump(cur + 1)}>
            {t("Lanjut", "Next")} <ChevronRight size={18} aria-hidden="true" />
          </Button>
        ) : (
          <Button className="px-2!" onClick={() => setConfirm(true)}>
            {t("Kumpulkan", "Submit")}
          </Button>
        )}
      </div>

      <Dialog open={sheet} onClose={() => setSheet(false)} title={t("Navigasi soal", "Question navigator")}>
        <Grid exam={exam} onPick={jump} />
        <Button tone="quiet" className="mt-5 w-full" onClick={() => setSheet(false)}>
          {t("Tutup", "Close")}
        </Button>
      </Dialog>

      <Dialog open={confirm} onClose={() => setConfirm(false)} title={t("Kumpulkan jawaban?", "Submit your answers?")}>
        <p>
          {answered === total
            ? t("Semua soal sudah dijawab.", "All questions are answered.")
            : t(`${total - answered} soal belum dijawab dan akan dihitung salah.`, `${total - answered} questions are unanswered and will count as wrong.`)}
          {flagged > 0 && ` ${t(`${flagged} soal masih ditandai.`, `${flagged} still flagged.`)}`}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => finishExam(exam.id)}>{t("Kumpulkan", "Submit")}</Button>
          <Button tone="quiet" onClick={() => setConfirm(false)}>
            {t("Kembali ke soal", "Back to questions")}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

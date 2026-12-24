import { useState } from "react";
import { Play } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, Dialog, PageHead, Segmented } from "../components/ui.jsx";
import { TOPICS } from "../data/topics.js";
import { EXAM_SIZES, allocate, minutesFor } from "../lib/exam.js";
import { clock } from "../lib/format.js";
import { go } from "../lib/router.js";

export default function MockSetup() {
  const { state, t, startExam, discardExam } = useApp();
  const [size, setSize] = useState(100);
  const [mode, setMode] = useState("standard");
  const [confirm, setConfirm] = useState(false);
  const plan = allocate(size);
  const most = Math.max(...Object.values(plan));

  return (
    <Page>
      <PageHead title={t("Simulasi ujian", "Mock exam")}>
        {t(
          "Komposisi soal mengikuti bobot 14 topik. Timer terus berjalan walau halaman ditutup, dan jawaban dikumpulkan otomatis saat waktu habis.",
          "Questions follow the 14 topic weights. The timer keeps running even if you close the page, and answers are submitted when time is up.",
        )}
      </PageHead>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-2 text-xl">{t("Jumlah soal", "Number of questions")}</h2>
          <Segmented
            label={t("Jumlah soal", "Number of questions")}
            value={size}
            onChange={setSize}
            options={EXAM_SIZES.map((n) => ({ value: n, label: String(n) }))}
          />

          <h2 className="mt-6 mb-2 text-xl">{t("Durasi", "Duration")}</h2>
          <Segmented
            label={t("Durasi", "Duration")}
            value={mode}
            onChange={setMode}
            options={[
              { value: "standard", label: `Standard, ${clock(minutesFor(size, "standard") * 60)}` },
              { value: "esl", label: `ESL, ${clock(minutesFor(size, "esl") * 60)}` },
            ]}
          />
          <p className="mt-2 max-w-[52ch] text-[15px] text-muted">
            {t(
              "Versi ESL memberi 110 menit untuk 100 soal bagi peserta yang bahasa ibunya bukan Inggris.",
              "The ESL version gives 110 minutes for 100 questions if English is not your first language.",
            )}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {state.active ? (
              <>
                <Button icon={Play} onClick={() => go("exam")}>
                  {t("Lanjutkan simulasi", "Resume mock exam")}
                </Button>
                <Button tone="quiet" onClick={() => setConfirm(true)}>
                  {t("Buang dan mulai baru", "Discard and start over")}
                </Button>
              </>
            ) : (
              <Button icon={Play} onClick={() => startExam(size, mode)}>
                {t(`Mulai ${size} soal`, `Start ${size} questions`)}
              </Button>
            )}
          </div>

          <aside className="mt-9 border-l-4 border-marker pl-4">
            <h2 className="mb-1.5 text-xl">{t("Beda dengan ujian asli", "How the real exam differs")}</h2>
            <ul className="max-w-[55ch] list-disc space-y-1.5 pl-5">
              <li>
                {t(
                  "Seluruh soal berbahasa Inggris dan punya lima opsi jawaban. Pakai mode EN untuk membiasakan diri.",
                  "All questions are in English and have five answer options. Use EN mode to get used to it.",
                )}
              </li>
              <li>
                {t(
                  "Open-book hanya untuk satu buku atau catatan. Aplikasi ini tidak boleh dibuka saat ujian.",
                  "Open book means one book or one set of notes. This app may not be open during the exam.",
                )}
              </li>
              <li>
                {t(
                  "Level Practitioner dan Master juga menuntut dua ujian spesialis dengan skor minimal yang sama.",
                  "Practitioner and Master also require two specialist exams at the same minimum score.",
                )}
              </li>
            </ul>
          </aside>
        </div>

        <div>
          <h2 className="mb-3 text-xl">{t(`Komposisi ${size} soal`, `Mix for ${size} questions`)}</h2>
          <ul className="space-y-2">
            {TOPICS.map((x) => (
              <li key={x.id} className="grid grid-cols-[minmax(0,1fr)_7rem_1.75rem] items-center gap-3">
                <span className="min-w-0 text-[15px]">{x.name}</span>
                <span className="h-2.5 rounded-r bg-panel">
                  <span className="block h-full rounded-r bg-petrol" style={{ width: `${(plan[x.id] / most) * 100}%` }} />
                </span>
                <span className="text-right font-semibold tabular-nums">{plan[x.id]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Dialog open={confirm} onClose={() => setConfirm(false)} title={t("Buang simulasi ini?", "Discard this mock exam?")}>
        <p>{t("Jawaban yang sudah diisi tidak akan dinilai atau disimpan.", "Your answers will not be graded or saved.")}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            tone="danger"
            onClick={() => {
              discardExam();
              setConfirm(false);
            }}
          >
            {t("Buang simulasi", "Discard mock exam")}
          </Button>
          <Button tone="quiet" onClick={() => setConfirm(false)}>
            {t("Batal", "Cancel")}
          </Button>
        </div>
      </Dialog>
    </Page>
  );
}

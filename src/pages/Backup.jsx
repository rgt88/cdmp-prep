import { useState } from "react";
import { Copy, Download, FileUp, Trash2, Upload } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, Dialog, PageHead } from "../components/ui.jsx";
import { parseImport, toExport } from "../lib/storage.js";

/** Pratinjau di dalam bingkai (sandbox) memblokir unduhan, jadi tombolnya bisa dimatikan saat build. */
const CAN_DOWNLOAD = import.meta.env.VITE_NO_DOWNLOAD !== "1";

export default function Backup() {
  const { state, t, replaceAll, reset } = useApp();
  const [text, setText] = useState("");
  const [pending, setPending] = useState(null);
  const [wipe, setWipe] = useState(false);
  const [msg, setMsg] = useState(null);

  const download = () => {
    const url = URL.createObjectURL(new Blob([toExport(state)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `cdmp-progres-${new Date().toLocaleDateString("sv")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg({ ok: true, text: t("File cadangan diunduh.", "Backup file downloaded.") });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toExport(state));
      setMsg({ ok: true, text: t("Teks JSON disalin. Tempel di perangkat lain.", "JSON text copied. Paste it on the other device.") });
    } catch {
      setText(toExport(state));
      setMsg({ ok: false, text: t("Browser menolak menyalin. Salin manual teks di kotak di bawah.", "The browser blocked copying. Copy the text in the box below by hand.") });
    }
  };

  const check = (raw) => {
    const next = parseImport(raw);
    if (next) setPending(next);
    else setMsg({ ok: false, text: t("Data tidak dikenali. Gunakan file atau teks hasil ekspor aplikasi ini.", "Data not recognized. Use a file or text exported from this app.") });
  };

  const answeredOf = (s) => Object.keys(s.q).length;

  return (
    <Page className="max-w-[52rem]!">
      <PageHead title={t("Pindahkan progres", "Move progress")}>
        {t(
          "Progres hanya tersimpan di browser ini. Untuk melanjutkan di HP atau laptop lain, ekspor di sini lalu impor di sana.",
          "Progress is stored only in this browser. To continue on another phone or laptop, export here and import there.",
        )}
      </PageHead>

      {msg && (
        <p role="status" className={`mb-6 rounded-md px-4 py-3 font-semibold ${msg.ok ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad"}`}>
          {msg.text}
        </p>
      )}

      <section>
        <h2 className="mb-1.5 text-2xl">{t("Ekspor dari perangkat ini", "Export from this device")}</h2>
        <p className="mb-4 text-muted">
          {t(
            `Berisi ${answeredOf(state)} soal yang pernah dikerjakan, ${state.exams.length} hasil simulasi, status materi, flashcard, dan catatan.`,
            `Contains ${answeredOf(state)} questions tried, ${state.exams.length} mock exam results, topic status, flashcards and notes.`,
          )}
        </p>
        <div className="flex flex-wrap gap-3">
          {CAN_DOWNLOAD && (
            <Button icon={Download} onClick={download}>
              {t("Unduh file JSON", "Download JSON file")}
            </Button>
          )}
          <Button tone={CAN_DOWNLOAD ? "quiet" : "primary"} icon={Copy} onClick={copy}>
            {t("Salin sebagai teks", "Copy as text")}
          </Button>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-1.5 text-2xl">{t("Impor ke perangkat ini", "Import to this device")}</h2>
        <p className="mb-4 text-muted">{t("Impor menggantikan seluruh progres yang ada di browser ini.", "Importing replaces all progress in this browser.")}</p>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border bg-page px-4 py-2 font-semibold focus-within:outline-3 focus-within:outline-petrol hover:bg-panel">
          <FileUp size={18} aria-hidden="true" />
          {t("Pilih file JSON", "Choose JSON file")}
          <input
            id="import-file"
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) check(await file.text());
            }}
          />
        </label>
        <label htmlFor="import-text" className="mt-5 mb-1.5 block font-semibold">
          {t("Atau tempel teks JSON", "Or paste JSON text")}
        </label>
        <textarea
          id="import-text"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          className="w-full rounded-md border bg-page p-3 text-base"
        />
        <Button icon={Upload} className="mt-2" disabled={!text.trim()} onClick={() => check(text)}>
          {t("Impor teks ini", "Import this text")}
        </Button>
      </section>

      <section className="mt-12 border-t pt-7">
        <h2 className="mb-3 text-2xl">{t("Mulai dari nol", "Start from zero")}</h2>
        <Button tone="quiet" icon={Trash2} onClick={() => setWipe(true)}>
          {t("Hapus semua progres", "Delete all progress")}
        </Button>
      </section>

      <p className="mt-12 max-w-[70ch] text-[15px] text-muted">
        {t(
          "Aplikasi belajar tidak resmi. Tidak berafiliasi dengan DAMA International. Soal dan ringkasan ditulis ulang untuk latihan dan bukan soal ujian asli; selalu rujuk DAMA-DMBOK2 Revised Edition.",
          "Unofficial study app, not affiliated with DAMA International. Questions and summaries were written for practice and are not real exam questions; always refer to the DAMA-DMBOK2 Revised Edition.",
        )}
      </p>

      <Dialog open={Boolean(pending)} onClose={() => setPending(null)} title={t("Ganti progres di browser ini?", "Replace progress in this browser?")}>
        {pending && (
          <p>
            {t(
              `Data impor berisi ${answeredOf(pending)} soal dan ${pending.exams.length} simulasi. Progres sekarang (${answeredOf(state)} soal, ${state.exams.length} simulasi) akan hilang.`,
              `The import has ${answeredOf(pending)} questions and ${pending.exams.length} mock exams. Current progress (${answeredOf(state)} questions, ${state.exams.length} mock exams) will be lost.`,
            )}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            onClick={() => {
              replaceAll(pending);
              setPending(null);
              setText("");
              setMsg({ ok: true, text: t("Progres berhasil diimpor.", "Progress imported.") });
            }}
          >
            {t("Ganti progres", "Replace progress")}
          </Button>
          <Button tone="quiet" onClick={() => setPending(null)}>
            {t("Batal", "Cancel")}
          </Button>
        </div>
      </Dialog>

      <Dialog open={wipe} onClose={() => setWipe(false)} title={t("Hapus semua progres?", "Delete all progress?")}>
        <p>
          {t(
            "Jawaban, hasil simulasi, flashcard, dan catatan di browser ini dihapus permanen. Ekspor dulu bila masih diperlukan.",
            "Answers, mock exam results, flashcards and notes in this browser will be permanently deleted. Export first if you still need them.",
          )}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            tone="danger"
            onClick={() => {
              reset();
              setWipe(false);
              setMsg({ ok: true, text: t("Semua progres dihapus.", "All progress deleted.") });
            }}
          >
            {t("Hapus progres", "Delete progress")}
          </Button>
          <Button tone="quiet" onClick={() => setWipe(false)}>
            {t("Batal", "Cancel")}
          </Button>
        </div>
      </Dialog>
    </Page>
  );
}

import { Check, X } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { LETTERS } from "../lib/format.js";

/**
 * Empat opsi jawaban.
 * `chosen`  : indeks opsi asli (0 = benar) atau undefined.
 * `reveal`  : tampilkan kunci dan pembahasan tiap opsi.
 */
export default function OptionList({ question, perm, chosen, reveal, onChoose }) {
  const { t, tx } = useApp();
  return (
    <ol className="space-y-2.5">
      {perm.map((orig, i) => {
        const [text, whyId, whyEn] = question.o[orig];
        const right = orig === 0;
        const mine = chosen === orig;
        let tone = "border-line bg-page hover:border-petrol";
        if (reveal) tone = right ? "border-ok bg-ok-soft" : mine ? "border-bad bg-bad-soft" : "border-line bg-page";
        else if (mine) tone = "border-petrol bg-panel ring-1 ring-petrol";

        const body = (
          <>
            <span
              className={`grid size-8 shrink-0 place-items-center rounded font-bold ${
                reveal && right
                  ? "bg-ok text-page"
                  : reveal && mine
                    ? "bg-bad text-page"
                    : mine
                      ? "bg-petrol text-on-petrol"
                      : "bg-panel text-ink"
              }`}
            >
              {reveal && right ? <Check size={18} aria-hidden="true" /> : reveal && mine ? <X size={18} aria-hidden="true" /> : LETTERS[i]}
            </span>
            <span className="min-w-0 pt-1">
              <span className="font-semibold">{tx(text)}</span>
              {reveal && (right || mine) && (
                <span className={`ml-2 text-[15px] font-bold ${right ? "text-ok" : "text-bad"}`}>
                  {right ? (mine ? t("Benar, pilihan Anda", "Correct, your choice") : t("Jawaban benar", "Correct answer")) : t("Pilihan Anda", "Your choice")}
                </span>
              )}
              {reveal && <span className="mt-1 block text-[15px] text-ink/85">{t(whyId, whyEn)}</span>}
            </span>
          </>
        );
        const cls = `flex w-full items-start gap-3 rounded-md border p-3 text-left ${tone}`;
        return (
          <li key={orig}>
            {onChoose && !reveal ? (
              <button type="button" aria-pressed={mine} className={cls} onClick={() => onChoose(orig)}>
                {body}
              </button>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

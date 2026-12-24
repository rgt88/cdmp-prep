import { useApp } from "../context/AppContext.jsx";
import { pct } from "../lib/format.js";

/** Batang horizontal per topik. rows: [{ id, name, value: 0..1|null, note, weak }] */
export default function TopicBars({ rows, renderAction }) {
  const { t } = useApp();
  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 py-3 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <a href={`#topic-${r.id}`} className="font-semibold hover:underline">
              {r.name}
            </a>
            <p className="text-[15px] text-muted">{r.note}</p>
          </div>
          <div className="order-3 col-span-2 flex items-center gap-3 sm:order-none sm:col-span-1">
            <div className="relative h-2.5 flex-1 rounded-r bg-panel">
              {r.value !== null && (
                <div className={`h-full rounded-r ${r.weak ? "bg-bad" : "bg-petrol"}`} style={{ width: `${Math.max(r.value * 100, 1)}%` }} />
              )}
              <span className="absolute -inset-y-1 left-[60%] w-px bg-muted" title={t("Ambang Associate 60%", "Associate threshold 60%")} />
            </div>
            <span className="w-24 text-right text-[15px] font-semibold tabular-nums">
              {r.value === null ? <span className="font-normal text-muted">{t("Belum diuji", "Untested")}</span> : pct(r.value)}
            </span>
          </div>
          {renderAction && <div className="justify-self-end">{renderAction(r)}</div>}
        </li>
      ))}
    </ul>
  );
}

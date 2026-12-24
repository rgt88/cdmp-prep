import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { pct } from "../lib/format.js";
import { go } from "../lib/router.js";

const R0 = 62; // radius lubang tengah
const R1 = 150; // radius penguasaan 100%
const GAP = 0.9; // jarak antar segmen (derajat)

const point = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r * Math.cos(a), r * Math.sin(a)];
};

/** Potongan cincin dari radius a ke b, sudut s sampai e. */
function ring(a, b, s, e) {
  const big = e - s > 180 ? 1 : 0;
  const p = [point(b, s), point(b, e), point(a, e), point(a, s)].map((c) => c.map((n) => n.toFixed(2)).join(" "));
  return `M${p[0]}A${b} ${b} 0 ${big} 1 ${p[1]}L${p[2]}A${a} ${a} 0 ${big} 0 ${p[3]}Z`;
}

/**
 * Roda kesiapan: lebar segmen = bobot ujian, isi segmen = penguasaan.
 * Jadi luas yang masih kosong memperlihatkan poin yang belum diamankan.
 */
export default function ExamWheel({ stats, weak, center }) {
  const { t } = useApp();
  const [pick, setPick] = useState(null);
  const sel = stats.find((s) => s.id === pick);

  // Tiga topik 2% berada di awal daftar; putar agar ketiganya jatuh di sisi kiri dan labelnya tidak bertumpuk.
  const segments = stats.reduce((list, s) => {
    const from = list.length ? list[list.length - 1].to : 270 - 0.03 * 360;
    return [...list, { ...s, from, to: from + s.weight * 3.6 }];
  }, []);

  return (
    <figure className="min-w-0">
      <svg viewBox="-290 -182 580 364" className="wheel mx-auto block w-full max-w-[640px] max-sm:-ml-[30%] max-sm:w-[160%]" role="group" aria-label={t("Roda kesiapan per topik", "Readiness wheel by topic")}>
        {segments.map((s) => {
          const mid = (s.from + s.to) / 2;
          const [lx, ly] = point(R1 + 13, mid);
          const from = s.from + GAP / 2;
          const to = s.to - GAP / 2;
          const isWeak = weak.has(s.id);
          return (
            <g
              key={s.id}
              role="button"
              tabIndex={0}
              aria-label={`${s.name}, ${t("bobot", "weight")} ${s.weight}%, ${t("penguasaan", "mastery")} ${s.mastery === null ? t("belum ada data", "no data yet") : pct(s.mastery)}`}
              onMouseEnter={() => setPick(s.id)}
              onMouseLeave={() => setPick(null)}
              onFocus={() => setPick(s.id)}
              onBlur={() => setPick(null)}
              onClick={() => go(`topic-${s.id}`)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go(`topic-${s.id}`))}
              className="cursor-pointer outline-none"
            >
              <path d={ring(R0, R1, from, to)} fill={pick === s.id ? "#2a7380" : "#1d5f6b"} />
              {s.mastery !== null && <path d={ring(R0, R0 + (R1 - R0) * s.mastery, from, to)} fill={isWeak ? "#ff8a70" : "#ffe045"} />}
              {pick === s.id && <path d={ring(R0, R1, from, to)} fill="none" stroke="#fff" strokeWidth="2" />}
              <text
                x={lx}
                y={ly}
                dy="0.35em"
                fontSize="13.5"
                fill="#fff"
                textAnchor={Math.abs(lx) < 14 ? "middle" : lx > 0 ? "start" : "end"}
                className="wheel-label"
              >
                {s.short}
              </text>
            </g>
          );
        })}
        {[0.6, 0.8].map((v) => (
          <circle key={v} r={R0 + (R1 - R0) * v} fill="none" stroke="#fff" strokeOpacity="0.55" strokeDasharray="2 4" pointerEvents="none" />
        ))}
        <g textAnchor="middle" fill="#fff" pointerEvents="none">
          <text y="4" fontSize="38" fontWeight="700" className="font-head">
            {sel ? (sel.mastery === null ? "–" : pct(sel.mastery)) : center.value}
          </text>
          <text y="26" fontSize="13.5">
            {sel ? sel.short : center.label}
          </text>
        </g>
      </svg>
      <figcaption className="mx-auto mt-3 max-w-[52ch] text-center text-[15px] text-white/85">
        {t(
          "Lebar segmen = bobot ujian. Isi = penguasaan. Garis putus-putus: 60% dan 80%.",
          "Segment width = exam weight. Fill = mastery. Dashed lines: 60% and 80%.",
        )}
        {weak.size > 0 && (
          <span className="mt-1 flex items-center justify-center gap-2">
            <span className="inline-block size-3 rounded-sm bg-coral" /> {t("Prioritas berikutnya", "Next priorities")}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

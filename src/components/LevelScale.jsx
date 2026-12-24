import { useApp } from "../context/AppContext.jsx";
import { LEVELS } from "../lib/scoring.js";

/** Skala 0–100 dengan ambang Associate, Practitioner, dan Master. Untuk latar petrol. */
export default function LevelScale({ score }) {
  const { t } = useApp();
  return (
    <div>
      <div className="relative h-3 rounded-full bg-white/20">
        {score !== null && <div className="h-full rounded-full bg-marker" style={{ width: `${Math.max(score, 2)}%` }} />}
        {LEVELS.map((l) => (
          <span key={l.id} className="absolute -top-1 h-5 w-0.5 bg-white" style={{ left: `${l.min}%` }} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
        {[...LEVELS].reverse().map((l) => {
          const hit = score !== null && score >= l.min;
          return (
            <li key={l.id} className={hit ? "font-bold text-marker" : "text-white/85"}>
              {l.name} ≥ {l.min}%{hit && <span className="sr-only"> ({t("tercapai", "reached")})</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

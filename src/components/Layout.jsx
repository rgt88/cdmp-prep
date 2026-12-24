import { BookOpen, HardDriveDownload, Languages, Layers, LayoutDashboard, Moon, Search, Sun, Timer } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { useNow } from "../lib/useNow.js";
import { clock } from "../lib/format.js";

const NAV = [
  { to: "dashboard", icon: LayoutDashboard, label: ["Kesiapan", "Readiness"], match: /^dashboard/ },
  { to: "study", icon: BookOpen, label: ["Materi", "Study"], match: /^(study|topic-)/ },
  { to: "practice", icon: Layers, label: ["Latihan", "Practice"], match: /^(practice|quiz-|cards)/ },
  { to: "mock", icon: Timer, label: ["Simulasi", "Exam"], match: /^(mock|exam|result-)/ },
  { to: "search", icon: Search, label: ["Cari", "Search"], match: /^search/ },
];

function Toggles({ className = "" }) {
  const { state, dark, setLang, setTheme, t } = useApp();
  const box = "inline-flex min-h-11 items-center gap-2 rounded-md px-2.5 font-semibold text-white hover:bg-white/10";
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <button
        type="button"
        className={box}
        onClick={() => setLang(state.lang === "id" ? "en" : "id")}
        aria-label={t("Bahasa Indonesia aktif. Ganti ke English", "English active. Switch to Bahasa Indonesia")}
      >
        <Languages size={18} aria-hidden="true" className="max-[359px]:hidden" />
        <span className={state.lang === "id" ? "text-marker" : "text-white/70"}>ID</span>
        <span className={state.lang === "en" ? "text-marker" : "text-white/70"}>EN</span>
      </button>
      <button
        type="button"
        className={box}
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label={dark ? t("Pakai mode terang", "Use light mode") : t("Pakai mode gelap", "Use dark mode")}
      >
        {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}

function RunningExam() {
  const { state, t } = useApp();
  const now = useNow();
  const left = (state.active.endsAt - now) / 1000;
  return (
    <a href="#exam" className="flex min-h-11 items-center justify-center gap-2 bg-marker px-4 py-2 font-semibold text-[#10262b]">
      <Timer size={18} aria-hidden="true" />
      <span className="tabular-nums">{t(`Simulasi berjalan, sisa ${clock(left)}`, `Mock exam running, ${clock(left)} left`)}</span>
      <span className="underline">{t("Kembali ke soal", "Back to questions")}</span>
    </a>
  );
}

export default function Layout({ route, children }) {
  const { state, saveOk, tx, t } = useApp();
  const inExam = route === "exam" && state.active;
  const dataActive = route === "backup";

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="on-frame sticky top-0 hidden h-dvh flex-col bg-frame px-3 py-6 text-white lg:flex">
        <a href="#dashboard" className="mb-8 block px-3 font-head text-2xl leading-tight font-bold">
          Persiapan CDMP
          <span className="block font-sans text-[15px] font-normal text-white/80">Data Management Fundamentals</span>
        </a>
        <nav aria-label={t("Navigasi utama", "Main navigation")} className="flex flex-col gap-1">
          {NAV.map((n) => {
            const on = n.match.test(route);
            return (
              <a
                key={n.to}
                href={`#${n.to}`}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-md px-3 font-semibold ${on ? "bg-marker text-[#10262b]" : "hover:bg-white/10"}`}
              >
                <n.icon size={20} aria-hidden="true" />
                {tx(n.label)}
              </a>
            );
          })}
        </nav>
        <div className="mt-auto space-y-2">
          <a
            href="#backup"
            aria-current={dataActive ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-md px-3 font-semibold ${dataActive ? "bg-marker text-[#10262b]" : "hover:bg-white/10"}`}
          >
            <HardDriveDownload size={20} aria-hidden="true" />
            {t("Pindahkan progres", "Move progress")}
          </a>
          <Toggles />
        </div>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        {!inExam && (
          <header className="on-frame flex items-center justify-between bg-frame px-4 pt-[calc(env(safe-area-inset-top)+0.25rem)] pb-1 text-white lg:hidden">
            <a href="#dashboard" className="font-head text-lg font-bold whitespace-nowrap sm:text-xl">
              Persiapan CDMP
            </a>
            <div className="flex items-center">
              <Toggles />
              <a href="#backup" aria-label={t("Pindahkan progres", "Move progress")} className="grid size-11 place-items-center rounded-md hover:bg-white/10">
                <HardDriveDownload size={18} aria-hidden="true" />
              </a>
            </div>
          </header>
        )}
        {state.active && !inExam && <RunningExam />}
        {!saveOk && (
          <p role="alert" className="bg-bad-soft px-4 py-2 text-center font-semibold text-bad">
            {t(
              "Browser menolak menyimpan data. Progres akan hilang saat halaman ditutup; salin cadangan lewat menu Pindahkan progres.",
              "The browser refused to store data. Progress will be lost when you close this page; copy a backup from Move progress.",
            )}
          </p>
        )}
        <main className={`flex-1 ${inExam ? "" : "pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-12"}`}>{children}</main>
      </div>

      {!inExam && (
        <nav
          aria-label={t("Navigasi utama", "Main navigation")}
          className="on-frame fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 bg-frame pb-[env(safe-area-inset-bottom)] text-white lg:hidden"
        >
          {NAV.map((n) => {
            const on = n.match.test(route);
            return (
              <a key={n.to} href={`#${n.to}`} aria-current={on ? "page" : undefined} className="flex min-h-16 flex-col items-center justify-center gap-1 text-[13px] font-semibold">
                <span className={`grid h-7 w-12 place-items-center rounded-full ${on ? "bg-marker text-[#10262b]" : ""}`}>
                  <n.icon size={20} aria-hidden="true" />
                </span>
                {tx(n.label)}
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}

export const Page = ({ children, className = "" }) => <div className={`mx-auto max-w-[68rem] px-4 py-8 sm:px-8 ${className}`}>{children}</div>;

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { load, sanitize, save, EMPTY } from "../lib/storage.js";
import { buildExam } from "../lib/exam.js";
import { gradeExam } from "../lib/scoring.js";
import { go } from "../lib/router.js";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const prefersDark = () => {
  const host = document.documentElement.dataset.theme;
  return host ? host === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const uid = () => Date.now().toString(36);

/** Memperbarui statistik soal dari daftar [{ id, ok }]. */
function withAnswers(q, answers) {
  const next = { ...q };
  for (const { id, ok } of answers) {
    const p = next[id] ?? { n: 0, c: 0, last: 0 };
    next[id] = { n: p.n + 1, c: p.c + (ok ? 1 : 0), last: ok ? 1 : 0 };
  }
  return next;
}

/** Menutup simulasi aktif dan memindahkannya ke riwayat. Aman bila terpanggil dua kali. */
function closeExam(s, now) {
  const x = s.active;
  if (!x) return s;
  const answered = x.items
    .map((it, i) => ({ id: it.id, i }))
    .filter(({ i }) => x.answers[i] !== undefined)
    .map(({ id, i }) => ({ id, ok: x.answers[i] === 0 }));
  const result = {
    id: x.id,
    at: Math.min(now, x.endsAt),
    size: x.size,
    mode: x.mode,
    minutes: x.minutes,
    items: x.items,
    answers: x.answers,
    flags: x.flags,
    usedSec: Math.round((Math.min(now, x.endsAt) - x.startedAt) / 1000),
    ...gradeExam(x),
  };
  return { ...s, q: withAnswers(s.q, answered), exams: [...s.exams, result], active: null };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(load);
  const [saveOk, setSaveOk] = useState(true);
  const [jump, setJump] = useState(null); // bagian materi yang dituju dari hasil pencarian

  useEffect(() => {
    setSaveOk(save(state));
  }, [state]);

  useEffect(() => {
    const onStorage = (e) => {
      if (!e.key?.startsWith("cdmp-prep") || !e.newValue) return;
      const next = sanitize(JSON.parse(e.newValue));
      if (next) setState(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = state.lang;
  }, [state.lang]);

  const [systemDark, setSystemDark] = useState(prefersDark);
  const dark = state.theme === "system" ? systemDark : state.theme === "dark";

  useEffect(() => {
    const update = () => setSystemDark(prefersDark());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const host = new MutationObserver(update); // bila halaman ditanam di situs yang mengatur data-theme
    media.addEventListener("change", update);
    host.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      media.removeEventListener("change", update);
      host.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const patch = useCallback((p) => setState((s) => ({ ...s, ...(typeof p === "function" ? p(s) : p) })), []);

  const actions = useMemo(
    () => ({
      setLang: (lang) => patch({ lang }),
      setTheme: (theme) => patch({ theme }),
      setTopicStatus: (id, status) =>
        patch((s) => {
          const topicStatus = { ...s.topicStatus };
          if (status) topicStatus[id] = status;
          else delete topicStatus[id];
          return { topicStatus };
        }),
      setNote: (id, text) => patch((s) => ({ notes: { ...s.notes, [id]: text } })),
      setCard: (id, known) => patch((s) => ({ cards: { ...s.cards, [id]: known ? 1 : 0 } })),
      recordAnswer: (id, ok) => patch((s) => ({ q: withAnswers(s.q, [{ id, ok }]) })),
      recordQuiz: (topic, score, total) =>
        patch((s) => ({ quizzes: [...s.quizzes, { id: `q${uid()}`, at: Date.now(), topic, score, total }] })),
      startExam: (size, mode) => {
        patch((s) => ({ active: buildExam(size, mode, s.q) }));
        go("exam");
      },
      patchExam: (fn) => patch((s) => (s.active ? { active: { ...s.active, ...fn(s.active) } } : {})),
      finishExam: (id) => {
        setState((s) => closeExam(s, Date.now()));
        go(`result-${id}`);
      },
      discardExam: () => patch({ active: null }),
      replaceAll: (next) => setState(next),
      reset: () => setState((s) => ({ ...EMPTY, lang: s.lang, theme: s.theme })),
    }),
    [patch],
  );

  const value = useMemo(() => {
    const en = state.lang === "en";
    return {
      state,
      saveOk,
      dark,
      jump,
      setJump,
      ...actions,
      /** t(id, en): teks antarmuka. */
      t: (id, enText) => (en ? enText : id),
      /** tx(v): konten yang bisa berupa string atau pasangan [id, en]. */
      tx: (v) => (Array.isArray(v) ? v[en ? 1 : 0] : v),
    };
  }, [state, saveOk, dark, jump, actions]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { TOPIC_BY_ID } from "../data/topics.js";
import { SECTIONS, search, tokensOf } from "../lib/search.js";
import { go } from "../lib/router.js";

const EXAMPLES = ["steward", "golden record", "lineage", "GARP", "SCD", "RPO", "bus matrix", "masking"];

/** Menstabilo kata yang cocok. */
function Marked({ text, tokens }) {
  if (!tokens.length) return text;
  const safe = tokens.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${safe.join("|")})`, "gi"));
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

export default function Search() {
  const { t, tx, setJump } = useApp();
  const [query, setQuery] = useState("");
  const input = useRef(null);
  const deferred = useDeferredValue(query);
  const results = useMemo(() => search(deferred), [deferred]);
  const tokens = tokensOf(deferred);

  useEffect(() => {
    input.current.focus();
  }, []);

  return (
    <Page>
      <h1 className="mb-5 text-3xl sm:text-4xl">{t("Cari di semua bab", "Search all chapters")}</h1>
      <div className="relative">
        <SearchIcon size={20} aria-hidden="true" className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
        <input
          ref={input}
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
          aria-label={t("Kata kunci", "Keywords")}
          placeholder={t("Istilah, aktivitas, deliverable, peran", "Term, activity, deliverable, role")}
          className="h-14 w-full rounded-md border-2 border-petrol bg-page px-12 text-lg placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              input.current.focus();
            }}
            aria-label={t("Hapus kata kunci", "Clear keywords")}
            className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded hover:bg-panel"
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      {!tokens.length ? (
        <div className="mt-6">
          <p className="mb-3 max-w-[65ch] text-muted">
            {t(
              "Hasil menampilkan nomor bab DMBOK2. Tebak dulu babnya sebelum melihat hasil: itulah kemampuan yang menghemat waktu saat ujian.",
              "Results show the DMBOK2 chapter number. Guess the chapter before you look: that skill is what saves time in the exam.",
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((x) => (
              <button key={x} type="button" onClick={() => setQuery(x)} className="min-h-11 rounded-md bg-panel px-4 font-semibold hover:bg-line">
                {x}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 mb-2 text-muted" role="status">
            {results.length === 0
              ? t("Tidak ditemukan. Coba istilah Inggrisnya atau kata yang lebih pendek.", "Nothing found. Try a shorter word or a synonym.")
              : results.length === 60
                ? t("60 hasil teratas", "Top 60 results")
                : t(`${results.length} hasil`, `${results.length} results`)}
          </p>
          <ul className="divide-y divide-line border-y border-line">
            {results.map((r) => {
              const topic = TOPIC_BY_ID[r.topic];
              return (
                <li key={r.key}>
                  <button
                    type="button"
                    onClick={() => {
                      setJump(r.section);
                      go(`topic-${r.topic}`);
                    }}
                    className="grid w-full grid-cols-[3.25rem_minmax(0,1fr)] gap-4 py-3 text-left hover:bg-panel"
                  >
                    <span className="flex h-12 flex-col items-center justify-center rounded-r-md bg-marker text-[#10262b]">
                      <span className="text-[13px] leading-none">{t("Bab", "Ch.")}</span>
                      <span className="font-head text-xl leading-tight font-bold">{topic.chapter}</span>
                    </span>
                    <span className="min-w-0">
                      {r.title && (
                        <span className="block font-semibold">
                          <Marked text={r.title} tokens={tokens} />
                        </span>
                      )}
                      <span className="block">
                        <Marked text={tx(r.text)} tokens={tokens} />
                      </span>
                      <span className="block text-[15px] text-muted">
                        {topic.name}, {tx(SECTIONS[r.section])}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </Page>
  );
}

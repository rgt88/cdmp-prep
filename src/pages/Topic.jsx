import { useEffect } from "react";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Layers, ListChecks } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, Segmented } from "../components/ui.jsx";
import { TOPICS, TOPIC_BY_ID } from "../data/topics.js";
import { CONTEXT } from "../data/contextDiagrams.js";
import { FLASHCARDS } from "../data/flashcards.js";
import { SECTIONS } from "../lib/search.js";
import { go } from "../lib/router.js";

function Block({ id, className = "", children }) {
  const { tx } = useApp();
  return (
    <section id={`sec-${id}`} className={`scroll-mt-6 rounded-md p-4 ${className || "bg-panel"}`}>
      <h3 className="mb-2.5 text-xl">{tx(SECTIONS[id])}</h3>
      {children}
    </section>
  );
}

const Bullets = ({ items }) => (
  <ul className="list-disc space-y-1.5 pl-5 marker:text-muted">
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

const Flow = () => (
  <span aria-hidden="true" className="grid place-items-center text-petrol">
    <ArrowRight size={26} className="hidden lg:block" />
    <ArrowDown size={26} className="lg:hidden" />
  </span>
);

export default function Topic({ id }) {
  const { state, t, tx, jump, setJump, setTopicStatus, setNote } = useApp();
  const topic = TOPIC_BY_ID[id];
  const c = CONTEXT[id];
  const i = TOPICS.indexOf(topic);
  const prev = TOPICS[i - 1];
  const next = TOPICS[i + 1];
  const terms = FLASHCARDS.filter((f) => f.topic === id);

  useEffect(() => {
    if (!jump) return;
    const el = document.getElementById(`sec-${jump}`);
    // Ditunda satu frame agar berjalan setelah App menggulir halaman ke atas.
    const frame = requestAnimationFrame(() => {
      el?.scrollIntoView({ block: "start" });
      setJump(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [jump, setJump]);

  return (
    <Page>
      <a href="#study" className="inline-flex min-h-11 items-center gap-1 font-semibold text-petrol">
        <ChevronLeft size={18} aria-hidden="true" /> {t("Semua materi", "All material")}
      </a>
      <div className="mt-1 mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl">{topic.name}</h1>
          <p className="mt-1.5 text-muted">
            {t("DMBOK2 bab", "DMBOK2 chapter")} {topic.chapter}, {t("bobot ujian", "exam weight")} {topic.weight}%
          </p>
        </div>
        <Segmented
          label={t("Status penguasaan", "Mastery status")}
          value={state.topicStatus[id] ?? ""}
          onChange={(v) => setTopicStatus(id, v)}
          options={[
            { value: "", label: t("Belum", "Not read") },
            { value: "learning", label: t("Dipelajari", "In progress") },
            { value: "done", label: t("Dikuasai", "Mastered") },
          ]}
        />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Block id="definition" className="bg-frame text-white">
          <p>{tx(c.definition)}</p>
        </Block>
        <Block id="goals">
          <ul className="list-disc space-y-1.5 pl-5 marker:text-muted">
            {c.goals.map((g) => (
              <li key={g[0]}>{tx(g)}</li>
            ))}
          </ul>
        </Block>
      </div>

      <div className="my-3 grid gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.5fr)_auto_minmax(0,1fr)]">
        <Block id="inputs">
          <Bullets items={c.inputs} />
        </Block>
        <Flow />
        <Block id="activities" className="border-2 border-petrol bg-page">
          <ol className="list-decimal space-y-2 pl-5 marker:font-bold marker:text-petrol">
            {c.activities.map(([name, subs]) => (
              <li key={name}>
                <span className="font-semibold">{name}</span>
                {subs.length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[15px] marker:text-muted">
                    {subs.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[15px] text-muted">(P) Plan, (D) Develop, (O) Operate, (C) Control</p>
        </Block>
        <Flow />
        <Block id="outputs">
          <Bullets items={c.outputs} />
        </Block>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Block id="tools">
          <Bullets items={c.tools} />
        </Block>
        <Block id="metrics">
          <Bullets items={c.metrics} />
        </Block>
        <Block id="roles">
          <Bullets items={c.roles} />
        </Block>
      </div>

      <section id="sec-keyPoints" className="mt-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl">{t("Poin kunci", "Key points")}</h2>
        <ul className="max-w-[75ch] space-y-3">
          {c.keyPoints.map((p) => (
            <li key={p[0]} className="border-l-4 border-marker pl-4">
              {tx(p)}
            </li>
          ))}
        </ul>
      </section>

      <section id="sec-terms" className="mt-10 scroll-mt-6">
        <h2 className="mb-3 text-2xl">{t("Istilah penting", "Key terms")}</h2>
        <dl className="divide-y divide-line border-y border-line">
          {terms.map((f) => (
            <div key={f.id} className="grid gap-x-6 py-3 md:grid-cols-[18rem_minmax(0,1fr)]">
              <dt className="font-semibold">{f.front}</dt>
              <dd>{tx(f.back)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button icon={ListChecks} onClick={() => go(`quiz-${id}`)}>
          {t("Kerjakan kuis topik ini", "Take this topic's quiz")}
        </Button>
        <Button tone="quiet" icon={Layers} onClick={() => go(`cards-${id}`)}>
          {t("Buka flashcard", "Open flashcards")}
        </Button>
      </div>

      <section className="mt-10">
        <label htmlFor="note" className="mb-2 block font-head text-2xl font-bold">
          {t("Catatan saya", "My notes")}
        </label>
        <textarea
          id="note"
          rows={5}
          value={state.notes[id] ?? ""}
          onChange={(e) => setNote(id, e.target.value)}
          placeholder={t("Misalnya nomor halaman buku atau jembatan keledai", "For example page numbers or mnemonics")}
          className="w-full rounded-md border bg-page p-3 placeholder:text-muted"
        />
        <p className="mt-1 text-[15px] text-muted">{t("Tersimpan otomatis di browser ini.", "Saved automatically in this browser.")}</p>
      </section>

      <nav aria-label={t("Topik lain", "Other topics")} className="mt-10 flex flex-wrap justify-between gap-3 border-t pt-5">
        {prev ? (
          <a href={`#topic-${prev.id}`} className="inline-flex min-h-11 items-center gap-1 font-semibold text-petrol hover:underline">
            <ChevronLeft size={18} aria-hidden="true" /> {prev.name}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={`#topic-${next.id}`} className="inline-flex min-h-11 items-center gap-1 font-semibold text-petrol hover:underline">
            {next.name} <ChevronRight size={18} aria-hidden="true" />
          </a>
        )}
      </nav>
    </Page>
  );
}

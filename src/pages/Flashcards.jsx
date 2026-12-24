import { useState } from "react";
import { Check, ChevronLeft, RotateCcw, Undo2 } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, Segmented } from "../components/ui.jsx";
import { FLASHCARDS } from "../data/flashcards.js";
import { TOPICS, TOPIC_BY_ID } from "../data/topics.js";
import { shuffle } from "../lib/exam.js";
import { useKeys } from "../lib/useKeys.js";

const CARD_BY_ID = Object.fromEntries(FLASHCARDS.map((c) => [c.id, c]));

const makeDeck = (topic, scope, known) =>
  shuffle(FLASHCARDS.filter((c) => (topic === "all" || c.topic === topic) && (scope === "all" || known[c.id] !== 1))).map((c) => c.id);

export default function Flashcards({ initialTopic }) {
  const { state, t, tx, setCard } = useApp();
  const [topic, setTopic] = useState(initialTopic);
  const [scope, setScope] = useState("open");
  const [deck, setDeck] = useState(() => makeDeck(initialTopic, "open", state.cards));
  const [flipped, setFlipped] = useState(false);

  const rebuild = (nextTopic, nextScope) => {
    setTopic(nextTopic);
    setScope(nextScope);
    setDeck(makeDeck(nextTopic, nextScope, state.cards));
    setFlipped(false);
  };

  const card = CARD_BY_ID[deck[0]];
  const inTopic = FLASHCARDS.filter((c) => topic === "all" || c.topic === topic);
  const known = inTopic.filter((c) => state.cards[c.id] === 1).length;

  /** Hafal: kartu keluar dari tumpukan. Belum: kembali ke paling bawah. */
  const grade = (ok) => {
    if (!card || !flipped) return;
    setCard(card.id, ok);
    setDeck(([first, ...rest]) => (ok ? rest : [...rest, first]));
    setFlipped(false);
  };

  useKeys((e) => {
    if (e.key === " " || e.key === "Enter") {
      if (e.target.closest?.("button, a")) return;
      e.preventDefault();
      if (card) setFlipped((f) => !f);
    }
    if (e.key === "1") grade(false);
    if (e.key === "2") grade(true);
  });

  return (
    <Page className="max-w-[46rem]!">
      <a href="#practice" className="inline-flex min-h-11 items-center gap-1 font-semibold text-petrol">
        <ChevronLeft size={18} aria-hidden="true" /> {t("Semua latihan", "All practice")}
      </a>
      <h1 className="mt-1 mb-5 text-3xl sm:text-4xl">Flashcard</h1>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <select
          id="card-topic"
          aria-label={t("Pilih topik", "Choose a topic")}
          value={topic}
          onChange={(e) => rebuild(e.target.value, scope)}
          className="min-h-12 max-w-full rounded-md border bg-page px-3 font-semibold"
        >
          <option value="all">{t("Semua topik", "All topics")}</option>
          {TOPICS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
        <Segmented
          label={t("Kartu yang ditampilkan", "Cards to show")}
          value={scope}
          onChange={(v) => rebuild(topic, v)}
          options={[
            { value: "open", label: t("Belum hafal", "Not memorized") },
            { value: "all", label: t("Semua", "All") },
          ]}
        />
      </div>

      <p className="mb-3 text-muted">
        {t(`${known} dari ${inTopic.length} kartu hafal, ${deck.length} tersisa di tumpukan.`, `${known} of ${inTopic.length} cards memorized, ${deck.length} left in the deck.`)}
      </p>

      {card ? (
        <>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? t("Tampilkan sisi depan", "Show front") : t("Balik kartu", "Flip card")}
            className={`flex min-h-72 w-full flex-col items-center justify-center gap-4 rounded-lg p-6 text-center sm:p-10 ${
              flipped ? "bg-panel text-ink" : "bg-frame text-white"
            }`}
          >
            <span className={`text-[15px] ${flipped ? "text-muted" : "text-white/80"}`}>{TOPIC_BY_ID[card.topic].name}</span>
            <span className={`font-head font-bold ${flipped ? "text-xl" : "text-3xl sm:text-4xl"}`}>{card.front}</span>
            {flipped ? (
              <span className="max-w-[48ch] text-lg">{tx(card.back)}</span>
            ) : (
              <span className="text-[15px] text-white/80">{t("Ketuk untuk melihat jawabannya", "Tap to see the answer")}</span>
            )}
          </button>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button tone="quiet" icon={Undo2} disabled={!flipped} onClick={() => grade(false)}>
              {t("Belum hafal", "Again")}
            </Button>
            <Button icon={Check} disabled={!flipped} onClick={() => grade(true)}>
              {t("Hafal", "Got it")}
            </Button>
          </div>
          <p className="mt-3 hidden text-center text-[15px] text-muted sm:block">
            {t("Spasi membalik kartu, 1 belum hafal, 2 hafal.", "Space flips the card, 1 for again, 2 for got it.")}
          </p>
        </>
      ) : (
        <div className="rounded-lg bg-ok-soft p-8 text-center">
          <p className="mb-4 font-head text-2xl font-bold">{t("Tumpukan ini selesai", "This deck is done")}</p>
          <Button icon={RotateCcw} onClick={() => rebuild(topic, "all")}>
            {t("Ulangi semua kartu", "Review all cards")}
          </Button>
        </div>
      )}
    </Page>
  );
}

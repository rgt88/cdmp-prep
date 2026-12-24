import { CircleCheck, CircleDashed, Search } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Page } from "../components/Layout.jsx";
import { Button, PageHead } from "../components/ui.jsx";
import { TOPICS } from "../data/topics.js";
import { CONTEXT } from "../data/contextDiagrams.js";
import { go } from "../lib/router.js";

export default function Study() {
  const { state, t, tx } = useApp();
  return (
    <Page>
      <PageHead title={t("Materi DAMA-DMBOK2", "DAMA-DMBOK2 material")}>
        {t(
          "Setiap topik diringkas dalam susunan Context Diagram. Nomor bab mengikuti buku, supaya Anda hafal letaknya saat ujian open-book.",
          "Each topic is summarized in Context Diagram layout. Chapter numbers follow the book, so you learn where things are for the open-book exam.",
        )}
      </PageHead>
      <Button tone="quiet" icon={Search} onClick={() => go("search")} className="mb-6">
        {t("Cari istilah di semua bab", "Search terms in all chapters")}
      </Button>
      <ul className="divide-y divide-line border-y border-line">
        {TOPICS.map((topic) => {
          const status = state.topicStatus[topic.id];
          return (
            <li key={topic.id}>
              <a href={`#topic-${topic.id}`} className="group grid grid-cols-[3.75rem_minmax(0,1fr)] gap-4 py-4 hover:bg-panel sm:grid-cols-[3.75rem_minmax(0,1fr)_9rem]">
                {/* Tab indeks: seperti penanda bab yang ditempel di buku */}
                <span className={`flex h-14 flex-col items-center justify-center rounded-r-md ${status === "done" ? "bg-petrol text-on-petrol" : "bg-marker text-[#10262b]"}`}>
                  <span className="text-[13px] leading-none">{t("Bab", "Ch.")}</span>
                  <span className="font-head text-2xl leading-tight font-bold">{topic.chapter}</span>
                </span>
                <span className="min-w-0">
                  <span className="font-head text-xl font-bold group-hover:underline">{topic.name}</span>
                  <span className="mt-0.5 line-clamp-2 block text-[15px] text-muted">{tx(CONTEXT[topic.id].definition)}</span>
                </span>
                <span className="col-start-2 flex items-center gap-x-4 text-[15px] sm:col-start-3 sm:flex-col sm:items-end sm:justify-center">
                  <span>
                    {t("Bobot", "Weight")} <strong>{topic.weight}%</strong>
                  </span>
                  <span className={`inline-flex items-center gap-1.5 ${status === "done" ? "font-semibold text-ok" : "text-muted"}`}>
                    {status === "done" ? <CircleCheck size={16} aria-hidden="true" /> : <CircleDashed size={16} aria-hidden="true" />}
                    {status === "done" ? t("Dikuasai", "Mastered") : status === "learning" ? t("Sedang dipelajari", "In progress") : t("Belum dibaca", "Not read")}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}

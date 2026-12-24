import { useEffect } from "react";
import Layout from "./components/Layout.jsx";
import { useApp } from "./context/AppContext.jsx";
import { useRoute } from "./lib/router.js";
import { useNow } from "./lib/useNow.js";
import { TOPIC_BY_ID } from "./data/topics.js";
import Dashboard from "./pages/Dashboard.jsx";
import Study from "./pages/Study.jsx";
import Topic from "./pages/Topic.jsx";
import Practice from "./pages/Practice.jsx";
import Quiz from "./pages/Quiz.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import MockSetup from "./pages/MockSetup.jsx";
import Exam from "./pages/Exam.jsx";
import Result from "./pages/Result.jsx";
import Search from "./pages/Search.jsx";
import Backup from "./pages/Backup.jsx";

/** Mengakhiri simulasi tepat saat waktu habis, di halaman mana pun pengguna berada. */
function ExamClock({ exam }) {
  const { finishExam } = useApp();
  const now = useNow();
  const over = now >= exam.endsAt;
  useEffect(() => {
    if (over) finishExam(exam.id);
  }, [over, exam.id, finishExam]);
  return null;
}

function screen(route, state) {
  const [head, ...rest] = route.split("-");
  const arg = rest.join("-");
  if (head === "topic" && TOPIC_BY_ID[arg]) return <Topic key={arg} id={arg} />;
  if (head === "quiz" && (TOPIC_BY_ID[arg] || arg === "mistakes")) return <Quiz key={arg} topicId={arg} />;
  if (head === "cards") return <Flashcards key={arg} initialTopic={TOPIC_BY_ID[arg] ? arg : "all"} />;
  if (head === "result") return <Result key={arg} id={arg} />;
  if (head === "exam") return state.active ? <Exam /> : <MockSetup />;
  if (head === "mock") return <MockSetup />;
  if (head === "study") return <Study />;
  if (head === "practice") return <Practice />;
  if (head === "search") return <Search />;
  if (head === "backup") return <Backup />;
  return <Dashboard />;
}

export default function App() {
  const { state } = useApp();
  const route = useRoute();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  return (
    <Layout route={route}>
      {state.active && <ExamClock key={state.active.id} exam={state.active} />}
      {screen(route, state)}
    </Layout>
  );
}

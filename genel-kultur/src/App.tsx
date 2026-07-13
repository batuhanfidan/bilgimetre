import { useMemo, useState } from "react";
import type {
  Category,
  Difficulty,
  Question,
  QuestionResult,
  QuizMode,
} from "./types";
import { QUESTIONS } from "./data/questions/index";
import { Home } from "./components/Home";
import { Setup, type SetupConfig } from "./components/Setup";
import { QuizChoice } from "./components/QuizChoice";
import { QuizWritten } from "./components/QuizWritten";
import { Results } from "./components/Results";

type Screen =
  | { name: "home" }
  | { name: "setup"; category: Category }
  | { name: "quiz"; category: Category; config: SetupConfig; seed: number }
  | {
      name: "results";
      category: Category;
      config: SetupConfig;
      results: QuestionResult[];
    };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickQuestions(
  categoryId: string,
  difficulty: Difficulty,
  mode: QuizMode,
  count: number,
): Question[] {
  const pool = QUESTIONS.filter(
    (q) =>
      q.category === categoryId &&
      q.difficulty === difficulty &&
      (mode === "coktan" || q.written !== undefined),
  );
  return shuffle(pool).slice(0, count);
}

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: "home" });

  const quizQuestions = useMemo(() => {
    if (screen.name !== "quiz") return [];
    const { config } = screen;
    return pickQuestions(
      screen.category.id,
      config.difficulty,
      config.mode,
      config.count,
    );
  }, [screen]);

  const goHome = () => setScreen({ name: "home" });

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 pt-8">
        <button
          onClick={goHome}
          className="display text-2xl font-black text-ink"
        >
          Bilgimetre<span className="text-cobalt">.</span>
        </button>
        <span className="text-sm text-ink-soft">Genel kültür yarışması</span>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-24">
        {screen.name === "home" && (
          <Home onPick={(category) => setScreen({ name: "setup", category })} />
        )}

        {screen.name === "setup" && (
          <Setup
            category={screen.category}
            onBack={goHome}
            onStart={(config) =>
              setScreen({
                name: "quiz",
                category: screen.category,
                config,
                seed: Date.now(),
              })
            }
          />
        )}

        {screen.name === "quiz" && screen.config.mode === "coktan" && (
          <QuizChoice
            key={screen.seed}
            category={screen.category}
            difficulty={screen.config.difficulty}
            questions={quizQuestions}
            onFinish={(results) =>
              setScreen({
                name: "results",
                category: screen.category,
                config: screen.config,
                results,
              })
            }
          />
        )}

        {screen.name === "quiz" && screen.config.mode === "yazmali" && (
          <QuizWritten
            key={screen.seed}
            category={screen.category}
            difficulty={screen.config.difficulty}
            questions={quizQuestions}
            onFinish={(results) =>
              setScreen({
                name: "results",
                category: screen.category,
                config: screen.config,
                results,
              })
            }
          />
        )}

        {screen.name === "results" && (
          <Results
            category={screen.category}
            config={screen.config}
            results={screen.results}
            onReplay={() =>
              setScreen({
                name: "quiz",
                category: screen.category,
                config: screen.config,
                seed: Date.now(),
              })
            }
            onSettings={() =>
              setScreen({ name: "setup", category: screen.category })
            }
            onHome={goHome}
          />
        )}
      </main>
    </div>
  );
}

import { useState } from "react";
import type { Category, Difficulty, Question, QuestionResult } from "../types";
import { DIFFICULTIES } from "../types";
import { QuizHeader } from "./QuizHeader";

interface Props {
  category: Category;
  difficulty: Difficulty;
  questions: Question[];
  onFinish: (results: QuestionResult[]) => void;
}

const LETTERS = ["A", "B", "C", "D"] as const;

export function QuizChoice({ category, difficulty, questions, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<QuestionResult[]>([]);

  const points = DIFFICULTIES.find((d) => d.id === difficulty)?.points ?? 10;
  const question = questions[index];
  const answered = selected !== null;
  const isLast = index === questions.length - 1;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    const correct = i === question.answer;
    setResults((r) => [...r, { question, correct, earned: correct ? points : 0 }]);
  }

  function next() {
    if (isLast) {
      onFinish(results);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  return (
    <section className="pt-14">
      <QuizHeader
        category={category}
        difficulty={difficulty}
        modeLabel="Şıklı"
        index={index}
        total={questions.length}
        answered={answered}
      />

      {question.flagCode && (
        <div className="mb-6 flex h-32 items-center justify-center border border-line bg-card sm:h-40">
          <span className={`fi fi-${question.flagCode} text-[5rem] sm:text-[6rem]`} aria-hidden />
        </div>
      )}

      <h2 className="display max-w-3xl text-2xl font-bold leading-snug text-ink sm:text-3xl">
        {question.text}
      </h2>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.answer;
          const isPicked = i === selected;

          let cls = "border-line bg-card hover:border-cobalt";
          if (answered && isCorrect) cls = "border-correct bg-correct-tint";
          else if (answered && isPicked) cls = "border-wrong bg-wrong-tint";
          else if (answered) cls = "border-line bg-card opacity-50";

          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={`flex items-center gap-4 border p-4 text-left transition-colors ${cls}`}
            >
              <span className="display flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-canvas text-sm font-bold text-ink">
                {LETTERS[i]}
              </span>
              <span className="font-medium text-ink">{opt}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-8 flex items-center justify-between">
          <p className={`font-medium ${selected === question.answer ? "text-correct" : "text-wrong"}`}>
            {selected === question.answer
              ? `Doğru! +${points} puan`
              : `Yanlış. Doğru cevap: ${question.options[question.answer]}`}
          </p>
          <button
            onClick={next}
            className="bg-cobalt px-6 py-3 font-semibold text-white transition-colors hover:bg-cobalt-deep"
          >
            {isLast ? "Sonucu gör" : "Sonraki soru"}
          </button>
        </div>
      )}
    </section>
  );
}

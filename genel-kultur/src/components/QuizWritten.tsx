import { useRef, useState } from "react";
import type { Category, Difficulty, Question, QuestionResult } from "../types";
import { WRITTEN_POINTS, normalizeAnswer } from "../types";
import { QuizHeader } from "./QuizHeader";

interface Props {
  category: Category;
  difficulty: Difficulty;
  questions: Question[];
  onFinish: (results: QuestionResult[]) => void;
}

const GUESSES_PER_HINT = 3;
const MAX_HINTS = 3;

type Status = "playing" | "correct" | "gaveup";

export function QuizWritten({ category, difficulty, questions, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("playing");
  const [results, setResults] = useState<QuestionResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const question = questions[index];
  const written = question.written!;
  const hintsOpen = Math.min(Math.floor(wrongGuesses.length / GUESSES_PER_HINT), MAX_HINTS);
  const potential = WRITTEN_POINTS[hintsOpen];
  const untilNextHint =
    hintsOpen < MAX_HINTS ? GUESSES_PER_HINT - (wrongGuesses.length % GUESSES_PER_HINT) : null;
  const isLast = index === questions.length - 1;

  function submitGuess() {
    const raw = guess.trim();
    if (!raw || status !== "playing") return;
    const normalized = normalizeAnswer(raw);
    if (wrongGuesses.some((g) => normalizeAnswer(g) === normalized)) {
      setGuess("");
      return;
    }
    const isCorrect = written.accepted.some((a) => normalizeAnswer(a) === normalized);
    if (isCorrect) {
      setStatus("correct");
      setResults((r) => [...r, { question, correct: true, earned: potential, hintsUsed: hintsOpen }]);
    } else {
      setWrongGuesses((w) => [...w, raw]);
      setGuess("");
      inputRef.current?.focus();
    }
  }

  function giveUp() {
    if (status !== "playing") return;
    setStatus("gaveup");
    setResults((r) => [...r, { question, correct: false, earned: 0, hintsUsed: hintsOpen }]);
  }

  function next() {
    if (isLast) {
      onFinish(results);
    } else {
      setIndex((i) => i + 1);
      setGuess("");
      setWrongGuesses([]);
      setStatus("playing");
    }
  }

  const done = status !== "playing";

  return (
    <section className="pt-14">
      <QuizHeader
        category={category}
        difficulty={difficulty}
        modeLabel="Yazmalı"
        index={index}
        total={questions.length}
        answered={done}
      />

      {question.flagCode && (
        <div className="mb-6 flex h-32 items-center justify-center border border-line bg-card sm:h-40">
          <span className={`fi fi-${question.flagCode} text-[5rem] sm:text-[6rem]`} aria-hidden />
        </div>
      )}

      <h2 className="display max-w-3xl text-2xl font-bold leading-snug text-ink sm:text-3xl">
        {question.text}
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        Cevabı yaz — büyük/küçük harf ve Türkçe karakter fark etmez. Şu an bu soru{" "}
        <span className="font-semibold text-ember">{potential} puan</span> değerinde.
      </p>

      <div className="mt-6 flex gap-3">
        <input
          ref={inputRef}
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitGuess()}
          disabled={done}
          placeholder="Cevabın..."
          aria-label="Cevabını yaz"
          className="w-full border border-line bg-card px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-cobalt disabled:opacity-50"
        />
        <button
          onClick={submitGuess}
          disabled={done || guess.trim() === ""}
          className="bg-cobalt px-6 py-3 font-semibold text-white transition-colors hover:bg-cobalt-deep disabled:opacity-40"
        >
          Dene
        </button>
      </div>

      {wrongGuesses.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink-soft">Tahminler:</span>
          {wrongGuesses.map((g, i) => (
            <span key={i} className="bg-wrong-tint px-2.5 py-1 text-sm text-wrong line-through">
              {g}
            </span>
          ))}
        </div>
      )}

      {hintsOpen > 0 && (
        <div className="mt-5 space-y-2">
          {written.hints.slice(0, hintsOpen).map((hint, i) => (
            <div key={i} className="flex gap-3 border border-hint-line bg-hint-tint p-3">
              <span className="text-sm font-semibold text-hint">İpucu {i + 1}</span>
              <span className="text-sm text-hint">{hint}</span>
            </div>
          ))}
        </div>
      )}

      {!done && (
        <div className="mt-6 flex items-center justify-between text-sm">
          <span className="text-ink-soft">
            {untilNextHint !== null
              ? `${untilNextHint} yanlış daha → İpucu ${hintsOpen + 1}`
              : "Tüm ipuçları açıldı"}
          </span>
          <button onClick={giveUp} className="text-ink-soft underline transition-colors hover:text-wrong">
            Pes et, cevabı göster
          </button>
        </div>
      )}

      {done && (
        <div className="mt-8 flex items-center justify-between">
          <p className={`font-medium ${status === "correct" ? "text-correct" : "text-wrong"}`}>
            {status === "correct"
              ? `Doğru! +${potential} puan${hintsOpen > 0 ? ` (${hintsOpen} ipucu kullanıldı)` : ""}`
              : `Cevap: ${written.accepted[0]}`}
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

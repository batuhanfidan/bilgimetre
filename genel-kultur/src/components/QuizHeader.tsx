import type { Category, Difficulty } from "../types";

interface Props {
  category: Category;
  difficulty: Difficulty;
  modeLabel: string;
  index: number;
  total: number;
  answered: boolean;
}

export function QuizHeader({ category, difficulty, modeLabel, index, total, answered }: Props) {
  return (
    <>
      <div className="mb-6 flex items-end justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: category.colorVar }}>
          {category.name} · {difficulty} · {modeLabel}
        </p>
        <p className="display text-4xl font-black leading-none text-line" aria-label={`Soru ${index + 1} / ${total}`}>
          <span className="text-ink">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-lg">/{total}</span>
        </p>
      </div>
      <div
        className="mb-10 h-1 w-full bg-line"
        role="progressbar"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full bg-cobalt transition-all duration-300"
          style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }}
        />
      </div>
    </>
  );
}

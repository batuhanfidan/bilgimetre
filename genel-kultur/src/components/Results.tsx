import type { Category, QuestionResult } from "../types";
import type { SetupConfig } from "./Setup";

interface Props {
  category: Category;
  config: SetupConfig;
  results: QuestionResult[];
  onReplay: () => void;
  onSettings: () => void;
  onHome: () => void;
}

function verdict(ratio: number): string {
  if (ratio === 1) return "Kusursuz seri! Bugün formundasın.";
  if (ratio >= 0.75) return "Çok iyi bir performans.";
  if (ratio >= 0.5) return "Fena değil — biraz daha antrenmanla tavan yaparsın.";
  return "Zor bir turdu. Bir tur daha dener misin?";
}

export function Results({ category, config, results, onReplay, onSettings, onHome }: Props) {
  const total = results.length;
  const correct = results.filter((r) => r.correct).length;
  const earned = results.reduce((sum, r) => sum + r.earned, 0);
  const ratio = total === 0 ? 0 : correct / total;

  return (
    <section className="pt-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: category.colorVar }}>
        {category.name} · {config.difficulty} · {config.mode === "coktan" ? "Şıklı" : "Yazmalı"}
      </p>

      <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-4">
        <div>
          <p className="text-sm text-ink-soft">Toplam puan</p>
          <p className="display text-6xl font-black text-ember">{earned}</p>
        </div>
        <div>
          <p className="text-sm text-ink-soft">Doğru</p>
          <p className="display text-6xl font-black text-ink">
            {correct}
            <span className="text-2xl text-ink-soft">/{total}</span>
          </p>
        </div>
      </div>

      <p className="mt-4 text-lg text-ink-soft">{verdict(ratio)}</p>

      <div className="mt-10 border border-line bg-card">
        {results.map((r, i) => (
          <div
            key={r.question.id}
            className={`flex items-start gap-4 p-4 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span
              className={`display mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-xs font-bold text-white ${
                r.correct ? "bg-correct" : "bg-wrong"
              }`}
              aria-label={r.correct ? "Doğru" : "Yanlış"}
            >
              {r.correct ? "✓" : "✗"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-ink">{r.question.text}</p>
              <p className="mt-0.5 text-sm text-ink-soft">
                Cevap: {r.question.options[r.question.answer]}
                {r.hintsUsed !== undefined && r.hintsUsed > 0 && ` · ${r.hintsUsed} ipucu kullanıldı`}
              </p>
            </div>
            <span className={`text-sm font-semibold ${r.earned > 0 ? "text-correct" : "text-ink-soft"}`}>
              +{r.earned}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={onReplay}
          className="bg-cobalt px-6 py-3 font-semibold text-white transition-colors hover:bg-cobalt-deep"
        >
          Tekrar oyna
        </button>
        <button
          onClick={onSettings}
          className="border border-line bg-card px-6 py-3 font-semibold text-ink transition-colors hover:border-ink-soft"
        >
          Farklı ayarlarla oyna
        </button>
        <button onClick={onHome} className="px-6 py-3 font-semibold text-ink-soft transition-colors hover:text-ink">
          Ana sayfa
        </button>
      </div>
    </section>
  );
}

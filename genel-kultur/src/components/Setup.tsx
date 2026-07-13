import { useMemo, useState } from "react";
import type { Category, Difficulty, QuizMode } from "../types";
import { DIFFICULTIES, SESSION_SIZES } from "../types";
import { QUESTIONS } from "../data/questions";

export interface SetupConfig {
  mode: QuizMode;
  difficulty: Difficulty;
  count: number;
}

interface Props {
  category: Category;
  onStart: (config: SetupConfig) => void;
  onBack: () => void;
}

export function Setup({ category, onStart, onBack }: Props) {
  const [mode, setMode] = useState<QuizMode>("coktan");
  const [difficulty, setDifficulty] = useState<Difficulty>("orta");
  const [count, setCount] = useState<number>(5);

  const available = useMemo(
    () =>
      QUESTIONS.filter(
        (q) =>
          q.category === category.id &&
          q.difficulty === difficulty &&
          (mode === "coktan" || q.written !== undefined)
      ).length,
    [category.id, difficulty, mode]
  );

  const effectiveCount = Math.min(count, available);

  return (
    <section className="pt-14">
      <button onClick={onBack} className="mb-8 text-sm text-ink-soft transition-colors hover:text-ink">
        ← Kategorilere dön
      </button>

      <div className="flex items-center gap-4">
        <span className="h-12 w-1.5" style={{ backgroundColor: category.colorVar }} aria-hidden />
        <h1 className="display text-4xl font-black text-ink">{category.name}</h1>
      </div>

      <div className="mt-10 space-y-8">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">Oyun modu</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <ModeCard
              active={mode === "coktan"}
              onClick={() => setMode("coktan")}
              title="Şıklı"
              desc="4 seçenek, hızlı tempo. Doğru şıkkı bul."
            />
            <ModeCard
              active={mode === "yazmali"}
              onClick={() => setMode("yazmali")}
              title="Yazmalı"
              desc="Şık yok, cevabı sen yaz. Her 3 yanlışta bir ipucu."
            />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">Zorluk</legend>
          <div className="grid grid-cols-3 gap-3">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.id}
                onClick={() => setDifficulty(d.id)}
                className={`border p-4 text-left transition-colors ${
                  difficulty === d.id
                    ? "border-cobalt bg-cobalt-tint"
                    : "border-line bg-card hover:border-ink-soft"
                }`}
              >
                <p className="display font-bold text-ink">{d.label}</p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {mode === "coktan" ? `${d.points} puan/soru` : "30 puana kadar"}
                </p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">Soru sayısı</legend>
          <div className="grid grid-cols-3 gap-3">
            {SESSION_SIZES.map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`border p-4 transition-colors ${
                  count === n
                    ? "border-cobalt bg-cobalt-tint"
                    : "border-line bg-card hover:border-ink-soft"
                }`}
              >
                <p className="display text-xl font-bold text-ink">{n}</p>
              </button>
            ))}
          </div>
          {available < count && (
            <p className="mt-3 text-sm text-ember">
              Bu kombinasyonda şu an {available} soru var — oturum {available} soruyla başlayacak.
              Soru bankası büyüdükçe bu sayı artar.
            </p>
          )}
        </fieldset>

        <button
          onClick={() => onStart({ mode, difficulty, count: effectiveCount })}
          disabled={available === 0}
          className="w-full bg-cobalt px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-cobalt-deep disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
        >
          Yarışmayı başlat
        </button>
      </div>
    </section>
  );
}

function ModeCard({
  active,
  onClick,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`border p-5 text-left transition-colors ${
        active ? "border-cobalt bg-cobalt-tint" : "border-line bg-card hover:border-ink-soft"
      }`}
    >
      <p className="display text-lg font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{desc}</p>
    </button>
  );
}

import type { Category } from "../types";
import { CATEGORIES } from "../types";
import { QUESTIONS } from "../data/questions";

interface Props {
  onPick: (category: Category) => void;
}

export function Home({ onPick }: Props) {
  return (
    <section className="pt-14">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cobalt">
        Kendini test et
      </p>
      <h1 className="display max-w-2xl text-4xl font-black leading-tight text-ink sm:text-5xl">
        Bugün kaç doğru çıkarabilirsin?
      </h1>
      <p className="mt-4 max-w-xl text-ink-soft">
        Bir kategori seç; modunu, zorluğunu ve soru sayısını belirle. Şıklarla hızlı
        oyna ya da yazmalı modda gerçek bir bilgi sınavına gir.
      </p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const total = QUESTIONS.filter((q) => q.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => onPick(cat)}
              className="group border border-line bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(22,24,29,0.08)]"
              style={{ borderLeft: `4px solid ${cat.colorVar}` }}
            >
              <p className="display text-xl font-bold text-ink">{cat.name}</p>
              <p className="mt-1 text-sm text-ink-soft">{total} soru</p>
              <p
                className="mt-4 text-sm font-semibold opacity-0 transition-opacity group-hover:opacity-100"
                style={{ color: cat.colorVar }}
              >
                Başla →
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

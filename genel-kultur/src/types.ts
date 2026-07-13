export type Difficulty = "kolay" | "orta" | "zor";
export type QuizMode = "coktan" | "yazmali";

export type CategoryId =
  | "tarih"
  | "cografya"
  | "bilim"
  | "sanat"
  | "spor"
  | "edebiyat"
  | "dizifilm"
  | "muzik"
  | "mitoloji"
  | "teknoloji"
  | "unluler"
  | "bayraklar";

export interface WrittenData {
  /** Kabul edilen cevaplar (normalize edilerek karşılaştırılır) */
  accepted: string[];
  /** Giderek netleşen 3 ipucu */
  hints: [string, string, string];
}

export interface Question {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
  text: string;
  options: [string, string, string, string];
  /** options dizisindeki doğru cevabın indeksi */
  answer: number;
  /** Varsa soru yazmalı modda da sorulabilir */
  written?: WrittenData;
  /** Bayraklar kategorisinde: ISO 3166-1 alpha-2 ülke kodu (küçük harf), flag-icons ile eşleşir */
  flagCode?: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  colorVar: string;
}

export const CATEGORIES: Category[] = [
  { id: "tarih", name: "Tarih", colorVar: "var(--color-cat-tarih)" },
  { id: "cografya", name: "Coğrafya", colorVar: "var(--color-cat-cografya)" },
  { id: "bilim", name: "Bilim", colorVar: "var(--color-cat-bilim)" },
  { id: "sanat", name: "Sanat", colorVar: "var(--color-cat-sanat)" },
  { id: "spor", name: "Spor", colorVar: "var(--color-cat-spor)" },
  { id: "edebiyat", name: "Edebiyat", colorVar: "var(--color-cat-edebiyat)" },
  { id: "dizifilm", name: "Dizi & Film", colorVar: "var(--color-cat-dizifilm)" },
  { id: "muzik", name: "Müzik", colorVar: "var(--color-cat-muzik)" },
  { id: "mitoloji", name: "Mitoloji", colorVar: "var(--color-cat-mitoloji)" },
  { id: "teknoloji", name: "Teknoloji", colorVar: "var(--color-cat-teknoloji)" },
  { id: "unluler", name: "Ünlüler & Biyografi", colorVar: "var(--color-cat-unluler)" },
  { id: "bayraklar", name: "Bayraklar", colorVar: "var(--color-cat-bayraklar)" },
];

export const DIFFICULTIES: { id: Difficulty; label: string; points: number }[] = [
  { id: "kolay", label: "Kolay", points: 10 },
  { id: "orta", label: "Orta", points: 15 },
  { id: "zor", label: "Zor", points: 20 },
];

/** Yazmalı mod puanı: kullanılan ipucu sayısına göre */
export const WRITTEN_POINTS = [30, 20, 10, 5] as const;

export const SESSION_SIZES = [5, 10, 15] as const;

/** Türkçe duyarlı normalizasyon: harf harf birebir, ama
 *  büyük/küçük harf, Türkçe karakter ve boşluk farkı cevabı bozmaz. */
export function normalizeAnswer(raw: string): string {
  return raw
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u")
    .replace(/\s+/g, " ")
    .trim();
}

export interface QuestionResult {
  question: Question;
  correct: boolean;
  earned: number;
  /** Yazmalı modda kullanılan ipucu sayısı */
  hintsUsed?: number;
}

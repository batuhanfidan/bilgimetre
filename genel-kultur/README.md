# Bilgimetre — Genel Kültür Yarışması

TypeScript + React + Vite + Tailwind CSS v4.

## Çalıştırma
```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # üretim derlemesi
```

## Oyun kurgusu
Ana sayfa → kategori seç → kurulum (mod + zorluk + soru sayısı) → quiz → sonuç.

- **Şıklı mod:** 4 seçenek. Puan: kolay 10, orta 15, zor 20.
- **Yazmalı mod:** Serbest cevap. Her 3 yanlışta bir ipucu açılır (en fazla 3).
  Puan ipucu sayısına göre: 30 → 20 → 10 → 5. Pes edersen 0.
  Eşleştirme birebirdir; yalnızca büyük/küçük harf, Türkçe karakter ve boşluk
  farkı tolere edilir (`normalizeAnswer`, src/types.ts).

## Soru eklemek
`src/data/questions.ts` içine aynı şemayla ekle. Soruyu yazmalı modda da
sormak istiyorsan `written: { accepted: [...], hints: [h1, h2, h3] }` alanını doldur.

## Tema
"Enerjik ciddiyet": açık gri-mavi zemin (#F4F6FA), beyaz kartlar, kobalt ana renk,
turuncu enerji vurgusu, kategori renk bantları. Fontlar: Archivo (başlık), Inter (metin).
Tüm tokenlar `src/index.css` içindeki `@theme` bloğunda.

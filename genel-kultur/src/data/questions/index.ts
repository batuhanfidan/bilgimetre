import type { Question } from "../../types";
import { TARIH } from "./tarih";
import { COGRAFYA } from "./cografya";
import { BILIM } from "./bilim";
import { SANAT } from "./sanat";
import { SPOR } from "./spor";
import { EDEBIYAT } from "./edebiyat";
import { DIZIFILM } from "./dizifilm";
import { MUZIK } from "./muzik";
import { MITOLOJI } from "./mitoloji";
import { TEKNOLOJI } from "./teknoloji";
import { UNLULER } from "./unluler";
import { BAYRAKLAR } from "./bayraklar";

export const QUESTIONS: Question[] = [
  ...TARIH,
  ...COGRAFYA,
  ...BILIM,
  ...SANAT,
  ...SPOR,
  ...EDEBIYAT,
  ...DIZIFILM,
  ...MUZIK,
  ...MITOLOJI,
  ...TEKNOLOJI,
  ...UNLULER,
  ...BAYRAKLAR,
];

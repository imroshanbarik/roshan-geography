import type { Chapter } from '../types';
import { ch01Resources } from './chapters/ch01_resources';
import { ch02Land } from './chapters/ch02_land';
import { ch03Soil } from './chapters/ch03_soil';
import { ch04Forest } from './chapters/ch04_forest';
import { ch05Wildlife } from './chapters/ch05_wildlife';
import { ch06Water } from './chapters/ch06_water';
import { ch07Mineral } from './chapters/ch07_mineral';
import { ch08Energy } from './chapters/ch08_energy';
import { ch09Agriculture } from './chapters/ch09_agriculture';
import { ch10Industry } from './chapters/ch10_industry';
import { ch11Transport } from './chapters/ch11_transport';
import { ch12Disaster } from './chapters/ch12_disaster';

export const CHAPTERS: Chapter[] = [
  ch01Resources,
  ch02Land,
  ch03Soil,
  ch04Forest,
  ch05Wildlife,
  ch06Water,
  ch07Mineral,
  ch08Energy,
  ch09Agriculture,
  ch10Industry,
  ch11Transport,
  ch12Disaster,
];

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

export const TOTAL_MCQS = CHAPTERS.reduce((sum, ch) => sum + ch.mcqs.length, 0);
export const TOTAL_SHORT_QUESTIONS = CHAPTERS.reduce(
  (sum, ch) => sum + ch.shortQuestions.length,
  0
);
export const TOTAL_LONG_QUESTIONS = CHAPTERS.reduce(
  (sum, ch) => sum + ch.longQuestions.length,
  0
);
export const TOTAL_DIFFERENCES = CHAPTERS.reduce(
  (sum, ch) => sum + ch.differences.length,
  0
);

import unit1 from './questions/unit1.json';
import unit2 from './questions/unit2.json';
import unit3 from './questions/unit3.json';
import unit4 from './questions/unit4.json';
import unit5 from './questions/unit5.json';
import unit6 from './questions/unit6.json';
import unit7 from './questions/unit7.json';
import unit8 from './questions/unit8.json';
import taUnit1 from './questions/tamil/unit1.json';
import taUnit2 from './questions/tamil/unit2.json';
import taUnit3 from './questions/tamil/unit3.json';
import taUnit4 from './questions/tamil/unit4.json';
import taUnit5 from './questions/tamil/unit5.json';
import taUnit6 from './questions/tamil/unit6.json';
import taUnit7 from './questions/tamil/unit7.json';
import taUnit8 from './questions/tamil/unit8.json';
import { Difficulty, Medium, Question, UnitId } from '../types/quiz';

export const QUESTIONS_BY_UNIT: Record<UnitId, Question[]> = {
  1: unit1 as Question[],
  2: unit2 as Question[],
  3: unit3 as Question[],
  4: unit4 as Question[],
  5: unit5 as Question[],
  6: unit6 as Question[],
  7: unit7 as Question[],
  8: unit8 as Question[],
};

export const TAMIL_QUESTIONS_BY_UNIT: Record<UnitId, Question[]> = {
  1: taUnit1 as Question[],
  2: taUnit2 as Question[],
  3: taUnit3 as Question[],
  4: taUnit4 as Question[],
  5: taUnit5 as Question[],
  6: taUnit6 as Question[],
  7: taUnit7 as Question[],
  8: taUnit8 as Question[],
};

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_BY_UNIT[1],
  ...QUESTIONS_BY_UNIT[2],
  ...QUESTIONS_BY_UNIT[3],
  ...QUESTIONS_BY_UNIT[4],
  ...QUESTIONS_BY_UNIT[5],
  ...QUESTIONS_BY_UNIT[6],
  ...QUESTIONS_BY_UNIT[7],
  ...QUESTIONS_BY_UNIT[8],
];

export const ALL_TAMIL_QUESTIONS: Question[] = [
  ...TAMIL_QUESTIONS_BY_UNIT[1],
  ...TAMIL_QUESTIONS_BY_UNIT[2],
  ...TAMIL_QUESTIONS_BY_UNIT[3],
  ...TAMIL_QUESTIONS_BY_UNIT[4],
  ...TAMIL_QUESTIONS_BY_UNIT[5],
  ...TAMIL_QUESTIONS_BY_UNIT[6],
  ...TAMIL_QUESTIONS_BY_UNIT[7],
  ...TAMIL_QUESTIONS_BY_UNIT[8],
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  [...ALL_QUESTIONS, ...ALL_TAMIL_QUESTIONS].map((q) => [q.id, q])
);

export function getQuestionsByUnit(medium: Medium = 'en'): Record<UnitId, Question[]> {
  return medium === 'ta' ? TAMIL_QUESTIONS_BY_UNIT : QUESTIONS_BY_UNIT;
}

export function getAllQuestions(medium: Medium = 'en'): Question[] {
  return medium === 'ta' ? ALL_TAMIL_QUESTIONS : ALL_QUESTIONS;
}

export function formatPdfRef(q: Question): string {
  if (q.pdfRef) return q.pdfRef;
  const parts = q.id.split('-');
  const num = parts[2] ?? '';
  return q.id.startsWith('ta-') ? `தமிழ் வழி Q${parts[3] ?? num}` : `Bookback Q${num}`;
}

export function getUnitQuestions(
  unitId: UnitId,
  difficulty?: Difficulty | 'all',
  medium: Medium = 'en'
): Question[] {
  const map = getQuestionsByUnit(medium);
  const list = map[unitId] ?? [];
  if (!difficulty || difficulty === 'all') return list;
  return list.filter((q) => q.difficulty === difficulty);
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDailyChallengeQuestion(dateStr: string, medium: Medium = 'en'): Question {
  const pool = getAllQuestions(medium);
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

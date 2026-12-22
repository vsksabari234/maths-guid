export type Medium = 'en' | 'ta';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type UnitId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface UnitMeta {
  id: UnitId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  topics: string[];
  tamilNumber: string;
  tamilTitle: string;
  tamilShortTitle: string;
  tamilDescription: string;
  tamilTopics: string[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  accentRing: string;
  barColor: string;
  iconName: string;
}

export interface Question {
  id: string;
  unitId: UnitId;
  source: 'Bookback';
  pdfRef?: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  formula: string;
  explanation: string;
  diagramId?: string;
}

export type QuizMode =
  | 'unit-chapter-test'
  | 'unit-wrong-review'
  | 'quick-test'
  | 'random-quiz'
  | 'full-mock'
  | 'daily-challenge'
  | 'wrong-practice'
  | 'bookmark-practice';

export interface QuizConfig {
  mode: QuizMode;
  title: string;
  unitId?: UnitId;
  questions: Question[];
  timed: boolean;
  durationSeconds: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface QuizAttemptQuestion {
  questionId: string;
  unitId: UnitId;
  selectedOptionIndex: number | null;
  correctOptionIndex: number;
  optionOrder: number[]; // maps displayed index -> original index
  isCorrect: boolean;
}

export interface QuizAttempt {
  id: string;
  mode: QuizMode;
  title: string;
  unitId?: UnitId;
  dateISO: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  percentage: number;
  timeTakenSeconds: number;
  timed: boolean;
  details: QuizAttemptQuestion[];
}

export interface UnitProgress {
  unitId: UnitId;
  attemptedIds: string[];
  masteredIds: string[];
  wrongIds: string[];
  quizzesCompleted: number;
  bestPercentage: number;
  lastPercentage: number | null;
  lastAttemptId: string | null;
}

export interface StudentProgressState {
  studentName: string;
  attempts: QuizAttempt[];
  unitProgress: Record<UnitId, UnitProgress>;
  bookmarks: string[];
  wrongQuestionIds: string[];
  dailyChallengeCompletedDates: string[];
  streakDays: number;
  lastActiveDate: string | null;
}

import {
  QUESTION_MAP,
  getAllQuestions,
  getQuestionsByUnit,
  getUnitQuestions,
  shuffleArray,
} from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Difficulty, Medium, Question, QuizConfig, UnitId } from '../types/quiz';

export function buildUnitChapterTest(
  unitId: UnitId,
  options: {
    difficulty: Difficulty | 'all';
    timed: boolean;
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
  },
  medium: Medium = 'en'
): QuizConfig {
  const unit = UNITS.find((u) => u.id === unitId)!;
  const uDisplay = getUnitDisplay(unit, medium);
  const unitPool = getQuestionsByUnit(medium)[unitId];
  let questions = getUnitQuestions(unitId, options.difficulty, medium);
  if (questions.length === 0) {
    questions = unitPool;
  }
  if (options.shuffleQuestions) {
    questions = shuffleArray(questions);
  }
  const diffLabel =
    options.difficulty === 'all'
      ? medium === 'ta'
        ? 'அனைத்து நிலைகள்'
        : 'All Levels'
      : options.difficulty.charAt(0).toUpperCase() + options.difficulty.slice(1);

  return {
    mode: 'unit-chapter-test',
    title:
      medium === 'ta'
        ? `${uDisplay.number}: ${uDisplay.title} — அத்தியாயத் தேர்வு (${diffLabel})`
        : `${uDisplay.number}: ${uDisplay.title} — Chapter Test (${diffLabel})`,
    unitId,
    questions,
    timed: options.timed,
    durationSeconds: Math.max(questions.length * 60, 300),
    shuffleQuestions: options.shuffleQuestions,
    shuffleOptions: options.shuffleOptions,
  };
}

export function buildUnitWrongReviewQuiz(
  unitId: UnitId,
  wrongIds: string[],
  medium: Medium = 'en'
): QuizConfig | null {
  const unit = UNITS.find((u) => u.id === unitId)!;
  const uDisplay = getUnitDisplay(unit, medium);
  const questions = wrongIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
  if (questions.length === 0) return null;

  return {
    mode: 'unit-wrong-review',
    title:
      medium === 'ta'
        ? `${uDisplay.number}: ${uDisplay.title} — தவறான வினாக்கள் பயிற்சி`
        : `${uDisplay.number}: ${uDisplay.title} — Wrong Answers Practice`,
    unitId,
    questions,
    timed: false,
    durationSeconds: questions.length * 60,
    shuffleQuestions: false,
    shuffleOptions: false,
  };
}

export function buildQuickTestQuiz(unitId?: UnitId, medium: Medium = 'en'): QuizConfig {
  if (unitId) {
    const unit = UNITS.find((u) => u.id === unitId)!;
    const uDisplay = getUnitDisplay(unit, medium);
    const questions = shuffleArray(getQuestionsByUnit(medium)[unitId]).slice(0, 10);
    return {
      mode: 'quick-test',
      title:
        medium === 'ta'
          ? `${uDisplay.number}: விரைவுத் தேர்வு (10 வினாக்கள்)`
          : `${uDisplay.number}: Quick Test (10 Questions)`,
      unitId,
      questions,
      timed: true,
      durationSeconds: 10 * 60,
      shuffleQuestions: true,
      shuffleOptions: true,
    };
  }
  const questions = shuffleArray(getAllQuestions(medium)).slice(0, 10);
  return {
    mode: 'quick-test',
    title:
      medium === 'ta'
        ? 'விரைவுத் தேர்வு — 10 கலப்பு வினாக்கள் (தமிழ் வழி)'
        : 'Quick Test — 10 Mixed Questions',
    questions,
    timed: true,
    durationSeconds: 10 * 60,
    shuffleQuestions: true,
    shuffleOptions: true,
  };
}

export function buildRandomQuiz(count = 20, medium: Medium = 'en'): QuizConfig {
  const questions = shuffleArray(getAllQuestions(medium)).slice(0, count);
  return {
    mode: 'random-quiz',
    title:
      medium === 'ta'
        ? `சீரற்ற வினாத் தேர்வு (${questions.length} வினாக்கள் · தமிழ் வழி)`
        : `Optional Random Quiz (${questions.length} Mixed Questions)`,
    questions,
    timed: true,
    durationSeconds: questions.length * 60,
    shuffleQuestions: true,
    shuffleOptions: true,
  };
}

export function buildFullMockTest(medium: Medium = 'en'): QuizConfig {
  // Balanced draw across all 8 units totaling 50 questions
  const picked: Question[] = [];
  const byUnit = getQuestionsByUnit(medium);
  const perUnitCounts: Record<UnitId, number> = {
    1: 6,
    2: 7,
    3: 7,
    4: 6,
    5: 6,
    6: 6,
    7: 6,
    8: 6,
  };

  for (const uid of [1, 2, 3, 4, 5, 6, 7, 8] as UnitId[]) {
    const unitPool = shuffleArray(byUnit[uid]);
    picked.push(...unitPool.slice(0, perUnitCounts[uid]));
  }

  return {
    mode: 'full-mock',
    title:
      medium === 'ta'
        ? 'முழு SSLC மாதிரித் தேர்வு (50 வினாக்கள் · தமிழ் வழி)'
        : 'Full SSLC Mock Test (50 Questions)',
    questions: shuffleArray(picked).slice(0, 50),
    timed: true,
    durationSeconds: 50 * 60,
    shuffleQuestions: true,
    shuffleOptions: true,
  };
}

export function buildWrongPracticeQuiz(wrongIds: string[], medium: Medium = 'en'): QuizConfig | null {
  const questions = wrongIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
  if (questions.length === 0) return null;
  return {
    mode: 'wrong-practice',
    title:
      medium === 'ta'
        ? `தவறான வினாக்கள் பயிற்சி (${questions.length})`
        : `Practice Incorrect Questions (${questions.length})`,
    questions,
    timed: false,
    durationSeconds: questions.length * 60,
    shuffleQuestions: true,
    shuffleOptions: false,
  };
}

export function buildBookmarkPracticeQuiz(bookmarkIds: string[], medium: Medium = 'en'): QuizConfig | null {
  const questions = bookmarkIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
  if (questions.length === 0) return null;
  return {
    mode: 'bookmark-practice',
    title:
      medium === 'ta'
        ? `சேமித்த வினாக்கள் பயிற்சி (${questions.length})`
        : `Bookmarked Questions Practice (${questions.length})`,
    questions,
    timed: false,
    durationSeconds: questions.length * 60,
    shuffleQuestions: false,
    shuffleOptions: false,
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

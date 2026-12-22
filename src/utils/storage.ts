import { Medium, QuizAttempt, StudentProgressState, UnitId, UnitProgress } from '../types/quiz';

const STORAGE_KEY_EN = 'mathspark_tn10_progress_v1';
const STORAGE_KEY_TA = 'mathspark_tn10_progress_ta_v1';
const MEDIUM_KEY = 'mathspark_tn10_medium_v1';

function getStorageKey(medium: Medium = 'en'): string {
  return medium === 'ta' ? STORAGE_KEY_TA : STORAGE_KEY_EN;
}

export function loadMedium(): Medium {
  try {
    const raw = localStorage.getItem(MEDIUM_KEY);
    return raw === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export function saveMedium(medium: Medium): void {
  try {
    localStorage.setItem(MEDIUM_KEY, medium);
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function createEmptyUnitProgress(unitId: UnitId): UnitProgress {
  return {
    unitId,
    attemptedIds: [],
    masteredIds: [],
    wrongIds: [],
    quizzesCompleted: 0,
    bestPercentage: 0,
    lastPercentage: null,
    lastAttemptId: null,
  };
}

export function createInitialProgress(): StudentProgressState {
  return {
    studentName: 'Student',
    attempts: [],
    unitProgress: {
      1: createEmptyUnitProgress(1),
      2: createEmptyUnitProgress(2),
      3: createEmptyUnitProgress(3),
      4: createEmptyUnitProgress(4),
      5: createEmptyUnitProgress(5),
      6: createEmptyUnitProgress(6),
      7: createEmptyUnitProgress(7),
      8: createEmptyUnitProgress(8),
    },
    bookmarks: [],
    wrongQuestionIds: [],
    dailyChallengeCompletedDates: [],
    streakDays: 0,
    lastActiveDate: null,
  };
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString(todayStr: string): string {
  const [y, m, d] = todayStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function loadProgress(medium: Medium = 'en'): StudentProgressState {
  try {
    const raw = localStorage.getItem(getStorageKey(medium));
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    const initial = createInitialProgress();
    const unitProgress = { ...initial.unitProgress };
    for (const uid of [1, 2, 3, 4, 5, 6, 7, 8] as UnitId[]) {
      if (parsed.unitProgress && parsed.unitProgress[uid]) {
        unitProgress[uid] = { ...initial.unitProgress[uid], ...parsed.unitProgress[uid] };
      }
    }
    return {
      ...initial,
      ...parsed,
      unitProgress,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      dailyChallengeCompletedDates: Array.isArray(parsed.dailyChallengeCompletedDates)
        ? parsed.dailyChallengeCompletedDates
        : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: StudentProgressState, medium: Medium = 'en'): void {
  try {
    localStorage.setItem(getStorageKey(medium), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function updateStreak(state: StudentProgressState, todayStr: string): { streakDays: number; lastActiveDate: string } {
  if (state.lastActiveDate === todayStr) {
    return { streakDays: Math.max(1, state.streakDays), lastActiveDate: todayStr };
  }
  const yesterdayStr = getYesterdayDateString(todayStr);
  if (state.lastActiveDate === yesterdayStr) {
    return { streakDays: state.streakDays + 1, lastActiveDate: todayStr };
  }
  return { streakDays: 1, lastActiveDate: todayStr };
}

export function recordQuizAttempt(
  state: StudentProgressState,
  attempt: QuizAttempt,
  medium: Medium = 'en'
): StudentProgressState {
  const todayStr = getTodayDateString();
  const streakUpdate = updateStreak(state, todayStr);

  const nextUnitProgress: Record<UnitId, UnitProgress> = { ...state.unitProgress };
  const globalWrongSet = new Set(state.wrongQuestionIds);

  // Update per-question mastery/wrong status per unit
  for (const detail of attempt.details) {
    const uid = detail.unitId;
    const prevUnit = nextUnitProgress[uid];
    const attemptedSet = new Set(prevUnit.attemptedIds);
    const masteredSet = new Set(prevUnit.masteredIds);
    const unitWrongSet = new Set(prevUnit.wrongIds);

    if (detail.selectedOptionIndex !== null) {
      attemptedSet.add(detail.questionId);
      if (detail.isCorrect) {
        masteredSet.add(detail.questionId);
        unitWrongSet.delete(detail.questionId);
        globalWrongSet.delete(detail.questionId);
      } else {
        masteredSet.delete(detail.questionId);
        unitWrongSet.add(detail.questionId);
        globalWrongSet.add(detail.questionId);
      }
    }

    nextUnitProgress[uid] = {
      ...prevUnit,
      attemptedIds: Array.from(attemptedSet),
      masteredIds: Array.from(masteredSet),
      wrongIds: Array.from(unitWrongSet),
    };
  }

  // Update unit-specific quiz completion metrics if attempt belongs to a specific unit
  if (attempt.unitId) {
    const target = nextUnitProgress[attempt.unitId];
    nextUnitProgress[attempt.unitId] = {
      ...target,
      quizzesCompleted: target.quizzesCompleted + 1,
      bestPercentage: Math.max(target.bestPercentage, attempt.percentage),
      lastPercentage: attempt.percentage,
      lastAttemptId: attempt.id,
    };
  }

  const nextState: StudentProgressState = {
    ...state,
    attempts: [attempt, ...state.attempts].slice(0, 50),
    unitProgress: nextUnitProgress,
    wrongQuestionIds: Array.from(globalWrongSet),
    streakDays: streakUpdate.streakDays,
    lastActiveDate: streakUpdate.lastActiveDate,
  };

  saveProgress(nextState, medium);
  return nextState;
}

export function markDailyChallengeCompleted(
  state: StudentProgressState,
  dateStr: string,
  isCorrect: boolean,
  questionId: string,
  medium: Medium = 'en'
): StudentProgressState {
  const streakUpdate = updateStreak(state, dateStr);
  const dates = Array.from(new Set([...state.dailyChallengeCompletedDates, dateStr]));
  const wrongSet = new Set(state.wrongQuestionIds);
  if (isCorrect) {
    wrongSet.delete(questionId);
  } else {
    wrongSet.add(questionId);
  }

  const nextState: StudentProgressState = {
    ...state,
    dailyChallengeCompletedDates: dates,
    wrongQuestionIds: Array.from(wrongSet),
    streakDays: streakUpdate.streakDays,
    lastActiveDate: streakUpdate.lastActiveDate,
  };
  saveProgress(nextState, medium);
  return nextState;
}

export function toggleQuestionBookmark(
  state: StudentProgressState,
  questionId: string,
  medium: Medium = 'en'
): StudentProgressState {
  const exists = state.bookmarks.includes(questionId);
  const bookmarks = exists
    ? state.bookmarks.filter((id) => id !== questionId)
    : [questionId, ...state.bookmarks];

  const nextState = { ...state, bookmarks };
  saveProgress(nextState, medium);
  return nextState;
}

export function updateStudentName(
  state: StudentProgressState,
  name: string,
  medium: Medium = 'en'
): StudentProgressState {
  const nextState = { ...state, studentName: name.trim() || 'Student' };
  saveProgress(nextState, medium);
  return nextState;
}

export function resetAllProgress(medium: Medium = 'en'): StudentProgressState {
  const fresh = createInitialProgress();
  saveProgress(fresh, medium);
  return fresh;
}

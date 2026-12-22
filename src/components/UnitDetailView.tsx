import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileWarning,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { getPdfFlaggedNotes } from '../data/pdfFlaggedNotes';
import { getQuestionsByUnit } from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Difficulty, Medium, QuizAttempt, StudentProgressState, UnitId } from '../types/quiz';
import { UnitIcon } from './UnitIcon';

interface UnitDetailViewProps {
  unitId: UnitId;
  medium: Medium;
  progress: StudentProgressState;
  onBack: () => void;
  onStartChapterTest: (
    unitId: UnitId,
    options: {
      difficulty: Difficulty | 'all';
      timed: boolean;
      shuffleQuestions: boolean;
      shuffleOptions: boolean;
    }
  ) => void;
  onStartUnitQuickTest: (unitId: UnitId) => void;
  onStartWrongReview: (unitId: UnitId) => void;
  onViewAttemptResults: (attempt: QuizAttempt) => void;
}

export const UnitDetailView: React.FC<UnitDetailViewProps> = ({
  unitId,
  medium,
  progress,
  onBack,
  onStartChapterTest,
  onStartUnitQuickTest,
  onStartWrongReview,
  onViewAttemptResults,
}) => {
  const isTa = medium === 'ta';
  const unit = UNITS.find((u) => u.id === unitId)!;
  const uDisplay = getUnitDisplay(unit, medium);
  const unitQuestions = getQuestionsByUnit(medium)[unitId];
  const uProg = progress.unitProgress[unitId];
  const flaggedNotes = getPdfFlaggedNotes(unitId, medium);

  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [timed, setTimed] = useState(true);
  const [shuffleQuestions, setShuffleQuestions] = useState(false);
  const [shuffleOptions, setShuffleOptions] = useState(false);

  const easyCount = unitQuestions.filter((q) => q.difficulty === 'easy').length;
  const medCount = unitQuestions.filter((q) => q.difficulty === 'medium').length;
  const hardCount = unitQuestions.filter((q) => q.difficulty === 'hard').length;

  const filteredQuestions =
    difficulty === 'all'
      ? unitQuestions
      : unitQuestions.filter((q) => q.difficulty === difficulty);
  const filteredCount =
    filteredQuestions.length > 0 ? filteredQuestions.length : unitQuestions.length;

  const masteredPct =
    unitQuestions.length > 0
      ? Math.round((uProg.masteredIds.length / unitQuestions.length) * 100)
      : 0;

  const lastAttempt = uProg.lastAttemptId
    ? progress.attempts.find((a) => a.id === uProg.lastAttemptId) ?? null
    : progress.attempts.find((a) => a.unitId === unitId) ?? null;

  const unitAttempts = progress.attempts.filter((a) => a.unitId === unitId);

  return (
    <div className="space-y-8 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {isTa ? 'அனைத்து 8 அலகுகளுக்கும் திரும்புக' : 'Back to All 8 Units'}
      </button>

      {/* Unit Header Card */}
      <section className={`rounded-3xl ${unit.accentBg} border ${unit.accentBorder} p-6 sm:p-8`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl bg-white border ${unit.accentBorder} ${unit.accentText} flex items-center justify-center shrink-0`}
              >
                <UnitIcon name={unit.iconName} className="w-6 h-6" />
              </div>
              <div>
                <div className={`text-xs font-bold ${unit.accentText}`}>{uDisplay.number}</div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {uDisplay.title}
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {uDisplay.description}
            </p>

            <div className="text-xs font-medium text-slate-600">
              {isTa
                ? `தமிழ் வழி PDF வினாக்கள்: ${unitQuestions.length} · தலைப்புகள்: ${uDisplay.topics.join(' · ')}`
                : `PDF Bookback Questions: ${unitQuestions.length} · Topics: ${uDisplay.topics.join(' · ')}`}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/90 border border-white p-4 min-w-[130px]">
              <div className="text-xs text-slate-500">{isTa ? 'PDF வினாக்கள்' : 'PDF Questions'}</div>
              <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                {unitQuestions.length}
              </div>
            </div>
            <div className="rounded-2xl bg-white/90 border border-white p-4 min-w-[130px]">
              <div className="text-xs text-slate-500">{isTa ? 'தேர்ச்சி' : 'Mastery'}</div>
              <div className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
                {masteredPct}%
              </div>
            </div>
            <div className="rounded-2xl bg-white/90 border border-white p-4 min-w-[130px]">
              <div className="text-xs text-slate-500">{isTa ? 'உயர்ந்த மதிப்பெண்' : 'Best Score'}</div>
              <div className="mt-1 font-display text-2xl font-bold text-indigo-700 tabular-nums">
                {uProg.bestPercentage}%
              </div>
            </div>
            <div className="rounded-2xl bg-white/90 border border-white p-4 min-w-[130px]">
              <div className="text-xs text-slate-500">{isTa ? 'முயற்சிகள்' : 'Attempts'}</div>
              <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                {uProg.quizzesCompleted}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Independent Unit Quiz Launcher & Options */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 space-y-6 shadow-xs">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {isTa ? `${uDisplay.number} தேர்வை அமைக்கவும்` : `Configure ${uDisplay.number} Quiz`}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {isTa
                ? `நீங்கள் பதிவேற்றிய தமிழ் வழி PDF-ல் உள்ள ${uDisplay.title} வினாக்கள் மட்டுமே சேர்க்கப்பட்டுள்ளன.`
                : `Only verified ${uDisplay.title} questions from your uploaded PDF are included.`}
            </p>
          </div>

          {/* Difficulty Segmented Control */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-700">
              {isTa ? 'கடின நிலை' : 'Difficulty Level'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setDifficulty('all')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  difficulty === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isTa ? `அனைத்தும் (${unitQuestions.length})` : `All (${unitQuestions.length})`}
              </button>
              <button
                type="button"
                onClick={() => setDifficulty('easy')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  difficulty === 'easy'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isTa ? `எளிது (${easyCount})` : `Easy (${easyCount})`}
              </button>
              <button
                type="button"
                onClick={() => setDifficulty('medium')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  difficulty === 'medium'
                    ? 'bg-white text-amber-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isTa ? `நடுத்தரம் (${medCount})` : `Medium (${medCount})`}
              </button>
              <button
                type="button"
                onClick={() => setDifficulty('hard')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  difficulty === 'hard'
                    ? 'bg-white text-rose-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isTa ? `கடினம் (${hardCount})` : `Hard (${hardCount})`}
              </button>
            </div>
          </div>

          {/* Interactive Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setTimed(!timed)}
              className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                timed
                  ? 'bg-indigo-50/70 border-indigo-300 text-indigo-900'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Clock className="w-4 h-4 shrink-0" />
                {isTa ? 'நேர அளவு' : 'Timer Mode'}
              </div>
              <span className="text-xs font-bold">{timed ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShuffleQuestions(!shuffleQuestions)}
              className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                shuffleQuestions
                  ? 'bg-indigo-50/70 border-indigo-300 text-indigo-900'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Shuffle className="w-4 h-4 shrink-0" />
                {isTa ? 'வினா மாற்றம்' : 'Shuffle Qs'}
              </div>
              <span className="text-xs font-bold">{shuffleQuestions ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShuffleOptions(!shuffleOptions)}
              className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                shuffleOptions
                  ? 'bg-indigo-50/70 border-indigo-300 text-indigo-900'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Shuffle className="w-4 h-4 shrink-0" />
                {isTa ? 'விடை மாற்றம்' : 'Shuffle Options'}
              </div>
              <span className="text-xs font-bold">{shuffleOptions ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* Primary Unit Action */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                onStartChapterTest(unitId, {
                  difficulty,
                  timed,
                  shuffleQuestions,
                  shuffleOptions,
                })
              }
              className="w-full py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" />
              {isTa
                ? `அத்தியாயத் தேர்வு (${filteredCount} வினாக்கள்)`
                : `Chapter Test (${filteredCount} Qs)`}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onStartUnitQuickTest(unitId)}
              className="py-2.5 px-4 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              {isTa ? 'விரைவுத் தேர்வு (10)' : 'Unit Quick Test (10 Qs)'}
            </button>

            <button
              type="button"
              disabled={uProg.wrongIds.length === 0}
              onClick={() => onStartWrongReview(unitId)}
              className="py-2.5 px-4 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isTa ? `தவறுகள் (${uProg.wrongIds.length})` : `Review Wrong (${uProg.wrongIds.length})`}
            </button>

            <button
              type="button"
              disabled={!lastAttempt}
              onClick={() => lastAttempt && onViewAttemptResults(lastAttempt)}
              className="py-2.5 px-4 rounded-xl bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-800 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <BarChart2 className="w-3.5 h-3.5" />
              {isTa ? 'முடிவுகள்' : 'View Results'}
            </button>
          </div>
        </section>

        {/* Unit Progress & Recent Unit Attempts */}
        <section className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {isTa ? `${uDisplay.number} முன்னேற்றம்` : `${uDisplay.number} Progress`}
            </h2>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {uProg.masteredIds.length}/{unitQuestions.length}{' '}
              {isTa ? 'தேர்ச்சி' : 'mastered'}
            </span>
          </div>

          <div className="space-y-2">
            <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${unit.barColor} transition-all duration-300`}
                style={{ width: `${masteredPct}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 tabular-nums">
              <span>
                {isTa ? 'முயன்றவை:' : 'Attempted:'} {uProg.attemptedIds.length}
              </span>
              <span>
                {isTa ? 'திருப்புதல் தேவை:' : 'Needs review:'} {uProg.wrongIds.length}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-sm font-bold text-slate-800">
              {isTa
                ? `சமீபத்திய ${uDisplay.shortTitle} தேர்வுகள்`
                : `Recent ${uDisplay.shortTitle} Quizzes`}
            </h3>
            {unitAttempts.length === 0 ? (
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 text-xs text-slate-600">
                {isTa
                  ? `${uDisplay.number}-ல் இன்னும் எந்தத் தேர்வும் எழுதவில்லை. உங்கள் மதிப்பெண்ணைப் பதிவு செய்ய அத்தியாயத் தேர்வைத் தொடங்கவும்.`
                  : `You have not completed a quiz in ${uDisplay.number} yet. Start Chapter Test or Unit Quick Test to record your score here.`}
              </div>
            ) : (
              <div className="space-y-2.5">
                {unitAttempts.slice(0, 4).map((att) => (
                  <button
                    key={att.id}
                    type="button"
                    onClick={() => onViewAttemptResults(att)}
                    className="w-full text-left p-3.5 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200/80 transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">
                        {att.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {att.correctCount}/{att.totalQuestions} {isTa ? 'சரி' : 'correct'} ·{' '}
                        {new Date(att.dateISO).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-bold text-indigo-700 tabular-nums">
                        {att.percentage}%
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {uProg.masteredIds.length === unitQuestions.length && unitQuestions.length > 0 && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-2.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {isTa
                ? `${uDisplay.number}-ன் அனைத்து ${unitQuestions.length} வினாக்களிலும் தேர்ச்சி பெற்றுவிட்டீர்கள்!`
                : `All ${unitQuestions.length} questions in ${uDisplay.number} mastered!`}
            </div>
          )}

          {flaggedNotes.length > 0 && (
            <details className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-xs text-amber-900">
              <summary className="cursor-pointer font-semibold flex items-center gap-1.5">
                <FileWarning className="w-4 h-4 text-amber-700 shrink-0" />
                {isTa
                  ? `PDF வினா சரிபார்ப்புக் குறிப்புகள் (${flaggedNotes.length})`
                  : `PDF Source Verification Notes (${flaggedNotes.length} flagged)`}
              </summary>
              <ul className="mt-2.5 space-y-1.5 text-amber-900/90 leading-relaxed">
                {flaggedNotes.map((item) => (
                  <li key={item.pdfRef}>
                    <span className="font-bold">{item.pdfRef}:</span> {item.reason}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      </div>
    </div>
  );
};

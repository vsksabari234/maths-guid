import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Send,
  X,
} from 'lucide-react';
import { formatPdfRef, shuffleArray } from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Medium, QuizAttempt, QuizAttemptQuestion, QuizConfig } from '../types/quiz';
import { formatDuration } from '../utils/quizFactory';
import { GeometryDiagram } from './GeometryDiagram';
import { MathText } from './MathText';

interface QuizPlayerProps {
  config: QuizConfig;
  medium: Medium;
  bookmarks: string[];
  onToggleBookmark: (questionId: string) => void;
  onSubmitQuiz: (attempt: QuizAttempt) => void;
  onCancelQuiz: () => void;
}

export const QuizPlayer: React.FC<QuizPlayerProps> = ({
  config,
  medium,
  bookmarks,
  onToggleBookmark,
  onSubmitQuiz,
  onCancelQuiz,
}) => {
  const isTa = medium === 'ta';
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [reviewMap, setReviewMap] = useState<Record<string, boolean>>({});
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const submittedRef = useRef(false);

  // Build stable per-question option orders once per quiz launch
  const optionOrders = useMemo(() => {
    const map: Record<string, number[]> = {};
    for (const q of config.questions) {
      map[q.id] = config.shuffleOptions ? shuffleArray([0, 1, 2, 3]) : [0, 1, 2, 3];
    }
    return map;
  }, [config]);

  const handleFinalizeSubmit = useCallback(
    (finalElapsed: number) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      let correctCount = 0;
      let wrongCount = 0;
      let unansweredCount = 0;

      const details: QuizAttemptQuestion[] = config.questions.map((q) => {
        const order = optionOrders[q.id] ?? [0, 1, 2, 3];
        const selectedDisplayed = selectedMap[q.id];
        const correctDisplayed = order.indexOf(q.correctIndex);

        if (selectedDisplayed === undefined) {
          unansweredCount++;
          return {
            questionId: q.id,
            unitId: q.unitId,
            selectedOptionIndex: null,
            correctOptionIndex: correctDisplayed,
            optionOrder: order,
            isCorrect: false,
          };
        }

        const isCorrect = order[selectedDisplayed] === q.correctIndex;
        if (isCorrect) correctCount++;
        else wrongCount++;

        return {
          questionId: q.id,
          unitId: q.unitId,
          selectedOptionIndex: selectedDisplayed,
          correctOptionIndex: correctDisplayed,
          optionOrder: order,
          isCorrect,
        };
      });

      const total = config.questions.length;
      const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

      const attempt: QuizAttempt = {
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        mode: config.mode,
        title: config.title,
        unitId: config.unitId,
        dateISO: new Date().toISOString(),
        totalQuestions: total,
        correctCount,
        wrongCount,
        unansweredCount,
        percentage,
        timeTakenSeconds: finalElapsed,
        timed: config.timed,
        details,
      };

      onSubmitQuiz(attempt);
    },
    [config, optionOrders, selectedMap, onSubmitQuiz]
  );

  // Timer tick
  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (config.timed && next >= config.durationSeconds) {
          window.clearInterval(id);
          setTimeout(() => handleFinalizeSubmit(config.durationSeconds), 0);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.timed, config.durationSeconds, handleFinalizeSubmit]);

  const currentQ = config.questions[currentIdx];
  const currentOrder = optionOrders[currentQ.id] ?? [0, 1, 2, 3];
  const currentUnit = UNITS.find((u) => u.id === currentQ.unitId)!;
  const currentUnitDisplay = getUnitDisplay(currentUnit, medium);
  const isBookmarked = bookmarks.includes(currentQ.id);
  const isMarkedForReview = Boolean(reviewMap[currentQ.id]);

  const answeredCount = Object.keys(selectedMap).length;
  const markedCount = Object.values(reviewMap).filter(Boolean).length;
  const unansweredCount = config.questions.length - answeredCount;
  const progressPct = Math.round(((currentIdx + 1) / config.questions.length) * 100);

  const remainingSeconds = Math.max(0, config.durationSeconds - elapsedSeconds);
  const isLowTime = config.timed && remainingSeconds <= 60;
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Quiz Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shrink-0"
              aria-label="Exit quiz"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-indigo-700 truncate">
                {config.title}
              </div>
              <div className="text-xs text-slate-500 tabular-nums">
                {isTa
                  ? `வினா ${currentIdx + 1} / ${config.questions.length} · பதிலளித்தவை ${answeredCount}`
                  : `Question ${currentIdx + 1} of ${config.questions.length} · Answered ${answeredCount}`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-semibold tabular-nums flex items-center gap-2 ${
                isLowTime
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" />
              {config.timed ? formatDuration(remainingSeconds) : formatDuration(elapsedSeconds)}
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              {isTa ? 'சமர்ப்பி' : 'Submit Quiz'}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Two-Column Quiz Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <section className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="text-xs font-semibold text-slate-500">
              <span className={currentUnit.accentText}>
                {currentUnitDisplay.number}: {currentUnitDisplay.title}
              </span>
              <span>
                {' '}
                · {formatPdfRef(currentQ)} ·{' '}
                {currentQ.difficulty.charAt(0).toUpperCase() + currentQ.difficulty.slice(1)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewMap((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  isMarkedForReview
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isMarkedForReview
                  ? isTa
                    ? 'மறுபரிசீலனையில்'
                    : 'Marked for Review'
                  : isTa
                  ? 'மறுபரிசீலனை'
                  : 'Mark for Review'}
              </button>

              <button
                type="button"
                onClick={() => onToggleBookmark(currentQ.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  isBookmarked
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {isBookmarked
                  ? isTa
                    ? 'சேமிக்கப்பட்டது'
                    : 'Bookmarked'
                  : isTa
                  ? 'சேமி'
                  : 'Bookmark'}
              </button>
            </div>
          </div>

          {currentQ.diagramId && (
            <div className="rounded-2xl bg-slate-50/70 border border-slate-200 p-4 max-w-sm">
              <GeometryDiagram diagramId={currentQ.diagramId} />
            </div>
          )}

          <div className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
            <span className="font-mono font-bold text-indigo-700 mr-2 tabular-nums">
              Q{currentIdx + 1}.
            </span>
            <MathText text={currentQ.question} />
          </div>

          {/* 4 Single-Select Options */}
          <div className="space-y-3">
            {currentOrder.map((origIdx, dispIdx) => {
              const isSelected = selectedMap[currentQ.id] === dispIdx;
              const optionText = currentQ.options[origIdx];

              return (
                <button
                  key={dispIdx}
                  type="button"
                  onClick={() =>
                    setSelectedMap((prev) => ({ ...prev, [currentQ.id]: dispIdx }))
                  }
                  className={`w-full p-4 rounded-xl border text-left transition-all duration-150 flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-indigo-50/90 border-indigo-500 text-indigo-950 ring-1 ring-indigo-500 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50/50 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {letters[dispIdx]}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-snug">
                      <MathText text={optionText} />
                    </span>
                  </div>

                  {isSelected && (
                    <span className="text-xs font-semibold text-indigo-700 flex items-center gap-1 shrink-0">
                      <Check className="w-4 h-4" />
                      {isTa ? 'தேர்வு' : 'Selected'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold text-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              {isTa ? 'முந்தைய' : 'Previous'}
            </button>

            <div className="flex items-center gap-2">
              {selectedMap[currentQ.id] !== undefined && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMap((prev) => {
                      const next = { ...prev };
                      delete next[currentQ.id];
                      return next;
                    })
                  }
                  className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors whitespace-nowrap"
                >
                  {isTa ? 'விடையை அழி' : 'Clear Choice'}
                </button>
              )}

              {currentIdx < config.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(config.questions.length - 1, i + 1))
                  }
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
                >
                  {isTa ? 'அடுத்து' : 'Next'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap"
                >
                  {isTa ? 'சரிபார்த்து சமர்ப்பி' : 'Review & Submit'}
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Question Navigation Panel */}
        <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              {isTa ? 'வினா வழிசெலுத்தி' : 'Question Navigator'}
            </h2>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {answeredCount}/{config.questions.length} {isTa ? 'முடிந்தது' : 'done'}
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
            {config.questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = selectedMap[q.id] !== undefined;
              const isReview = Boolean(reviewMap[q.id]);

              let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
              if (isReview) {
                btnClass = 'bg-amber-50 border-amber-300 text-amber-800';
              } else if (isAnswered) {
                btnClass = 'bg-emerald-50 border-emerald-300 text-emerald-800';
              }

              if (isCurrent) {
                btnClass += ' ring-2 ring-indigo-600 border-indigo-600 font-bold';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-10 rounded-xl border font-mono text-xs font-semibold tabular-nums transition-all flex items-center justify-center relative ${btnClass}`}
                  aria-label={`Question ${idx + 1}${isAnswered ? ', answered' : ''}${isReview ? ', marked for review' : ''}`}
                >
                  {idx + 1}
                  {isReview && (
                    <Flag className="w-2.5 h-2.5 text-amber-700 absolute top-1 right-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explicit Accessible Legend (Never Hue-Only) */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-700 flex items-center justify-center font-mono text-[10px] font-bold">
                ✓
              </span>
              <span>{isTa ? 'விடையளித்தது' : 'Answered'} ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-amber-50 border border-amber-300 text-amber-700 flex items-center justify-center">
                <Flag className="w-3 h-3" />
              </span>
              <span>{isTa ? 'மீள்பார்வை' : 'Review'} ({markedCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-slate-50 border border-slate-200 text-slate-500 flex items-center justify-center font-mono text-[10px]">
                –
              </span>
              <span>{isTa ? 'விடையளிக்காதது' : 'Unanswered'} ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-white border-2 border-indigo-600 text-indigo-700 flex items-center justify-center font-mono text-[10px] font-bold">
                •
              </span>
              <span>{isTa ? 'தற்போதைய வினா' : 'Current'}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Confirmation Before Final Submission Modal */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xl space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 id="submit-modal-title" className="font-display text-xl font-bold text-slate-900">
                  {isTa ? 'தேர்வை சமர்ப்பிக்கவா?' : 'Submit Quiz?'}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {isTa
                    ? 'சமர்ப்பித்த பிறகு உங்கள் விடைகள் மதிப்பீடு செய்யப்பட்டு விளக்கங்கள் காட்டப்படும்.'
                    : 'Once submitted, your answers will be evaluated and explanations will be unlocked.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <div className="font-display text-xl font-bold text-emerald-800 tabular-nums">
                  {answeredCount}
                </div>
                <div className="text-xs text-emerald-700">
                  {isTa ? 'விடையளித்தது' : 'Answered'}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3">
                <div className="font-display text-xl font-bold text-amber-800 tabular-nums">
                  {markedCount}
                </div>
                <div className="text-xs text-amber-700">
                  {isTa ? 'மீள்பார்வை' : 'Marked'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="font-display text-xl font-bold text-slate-800 tabular-nums">
                  {unansweredCount}
                </div>
                <div className="text-xs text-slate-600">
                  {isTa ? 'விடையளிக்காதது' : 'Unanswered'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors"
              >
                {isTa ? 'தேர்வைத் தொடரவும்' : 'Continue Quiz'}
              </button>
              <button
                type="button"
                onClick={() => handleFinalizeSubmit(elapsedSeconds)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
              >
                {isTa ? 'சமர்ப்பிப்பதை உறுதிசெய்' : 'Confirm Submit'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-modal-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-xl space-y-5">
            <div>
              <h2 id="exit-modal-title" className="font-display text-xl font-bold text-slate-900">
                {isTa ? 'தற்போதைய தேர்விலிருந்து வெளியேறவா?' : 'Leave Current Quiz?'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {isTa
                  ? 'முதலில் தேர்வை சமர்ப்பிக்காவிட்டால் உங்கள் தற்போதைய விடைகள் மதிப்பிடப்படாது.'
                  : 'Your current answers will not be scored unless you submit the quiz first.'}
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700"
              >
                {isTa ? 'தேர்வில் தொடரவும்' : 'Stay in Quiz'}
              </button>
              <button
                type="button"
                onClick={onCancelQuiz}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold"
              >
                {isTa ? 'வெளியேறு' : 'Exit Quiz'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

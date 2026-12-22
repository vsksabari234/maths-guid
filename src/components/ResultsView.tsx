import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Home,
  MinusCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { QUESTION_MAP, formatPdfRef } from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Medium, QuizAttempt, UnitId } from '../types/quiz';
import { formatDuration } from '../utils/quizFactory';
import { GeometryDiagram } from './GeometryDiagram';
import { MathText } from './MathText';

interface ResultsViewProps {
  attempt: QuizAttempt;
  medium: Medium;
  bookmarks: string[];
  onToggleBookmark: (questionId: string) => void;
  onRetryQuiz: () => void;
  onBackToDashboard: () => void;
  onBackToUnit?: (unitId: UnitId) => void;
  onOpenCertificate: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  attempt,
  medium,
  bookmarks,
  onToggleBookmark,
  onRetryQuiz,
  onBackToDashboard,
  onBackToUnit,
  onOpenCertificate,
}) => {
  const isTa = medium === 'ta';
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct' | 'bookmarked'>('all');

  const getPerformanceInfo = (pct: number) => {
    if (pct >= 85) {
      return {
        level: isTa ? 'சிறந்த தேர்ச்சி' : 'Outstanding Mastery',
        message: isTa ? 'மிகச் சிறப்பு!' : 'Excellent Work!',
        ringColor: '#059669',
        bgTint: 'bg-emerald-50/70 border-emerald-200',
        textTint: 'text-emerald-700',
      };
    }
    if (pct >= 65) {
      return {
        level: isTa ? 'வலுவான அடித்தளம்' : 'Strong Foundation',
        message: isTa ? 'நல்ல முயற்சி!' : 'Great Effort!',
        ringColor: '#4F46E5',
        bgTint: 'bg-indigo-50/70 border-indigo-200',
        textTint: 'text-indigo-700',
      };
    }
    if (pct >= 40) {
      return {
        level: isTa ? 'வளரும் தன்னம்பிக்கை' : 'Developing Confidence',
        message: isTa ? 'நல்ல முன்னேற்றம்!' : 'Good Progress!',
        ringColor: '#0284C7',
        bgTint: 'bg-sky-50/70 border-sky-200',
        textTint: 'text-sky-700',
      };
    }
    return {
      level: isTa ? 'மேலும் பயிற்சி தேவை' : 'Needs More Practice',
      message: isTa ? 'தொடர்ந்து பயிற்சி செய்யுங்கள்!' : 'Keep Practicing!',
      ringColor: '#EA580C',
      bgTint: 'bg-orange-50/70 border-orange-200',
      textTint: 'text-orange-700',
    };
  };

  const perf = getPerformanceInfo(attempt.percentage);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (attempt.percentage / 100) * circumference;

  const filteredDetails = attempt.details.filter((d) => {
    if (filter === 'wrong') return d.selectedOptionIndex !== null && !d.isCorrect;
    if (filter === 'correct') return d.isCorrect;
    if (filter === 'bookmarked') return bookmarks.includes(d.questionId);
    return true;
  });

  const scrollToExplanations = () => {
    const el = document.getElementById('answer-explanations');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-10 pb-16">
      {/* Results Summary Banner */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Animated Score Circle */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center space-y-3">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg className="w-44 h-44 -rotate-90" viewBox="0 0 160 160">
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="12"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={perf.ringColor}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: targetOffset }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-4xl font-extrabold text-slate-900 tabular-nums">
                  {attempt.percentage}%
                </span>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {attempt.correctCount} / {attempt.totalQuestions} {isTa ? 'மதிப்பெண்' : 'Marks'}
                </span>
              </div>
            </div>

            <div className={`px-4 py-1.5 rounded-xl border text-xs font-bold ${perf.bgTint} ${perf.textTint}`}>
              {perf.level}
            </div>
          </div>

          {/* Metrics & Actions */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <div className="text-xs font-semibold text-indigo-700">{attempt.title}</div>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900">
                {perf.message}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {isTa ? 'முடித்த நேரம்:' : 'Completed on'} {new Date(attempt.dateISO).toLocaleString()} ·{' '}
                {isTa ? 'எடுத்த நேரம்:' : 'Time taken:'}{' '}
                <span className="font-mono font-semibold text-slate-800">
                  {formatDuration(attempt.timeTakenSeconds)}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                <div className="text-xs text-slate-500">{isTa ? 'மொத்த வினாக்கள்' : 'Total Questions'}</div>
                <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {attempt.totalQuestions}
                </div>
              </div>
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
                <div className="text-xs text-emerald-700">{isTa ? 'சரி' : 'Correct'}</div>
                <div className="mt-1 font-display text-2xl font-bold text-emerald-800 tabular-nums">
                  {attempt.correctCount}
                </div>
              </div>
              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4">
                <div className="text-xs text-rose-700">{isTa ? 'தவறு' : 'Wrong'}</div>
                <div className="mt-1 font-display text-2xl font-bold text-rose-800 tabular-nums">
                  {attempt.wrongCount}
                </div>
              </div>
              <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4">
                <div className="text-xs text-amber-700">{isTa ? 'பதிலளிக்காதவை' : 'Unanswered'}</div>
                <div className="mt-1 font-display text-2xl font-bold text-amber-800 tabular-nums">
                  {attempt.unansweredCount}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToExplanations}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {isTa ? 'விடைகளைப் பார்' : 'Review Answers'}
              </button>

              <button
                type="button"
                onClick={onRetryQuiz}
                className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                {isTa ? 'மீண்டும் முயற்சி' : 'Retry Quiz'}
              </button>

              {attempt.unitId && onBackToUnit && (
                <button
                  type="button"
                  onClick={() => onBackToUnit(attempt.unitId!)}
                  className="px-5 py-2.5 rounded-xl bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-800 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {isTa ? `அலகு ${attempt.unitId}` : `Unit ${attempt.unitId} Hub`}
                </button>
              )}

              <button
                type="button"
                onClick={onBackToDashboard}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Home className="w-4 h-4" />
                {isTa ? 'முகப்பு / தேர்ச்சி' : 'Back to Dashboard'}
              </button>

              {attempt.mode === 'full-mock' && (
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="px-5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Award className="w-4 h-4" />
                  {isTa ? 'சான்றிதழ்' : 'View Certificate'}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Answer Explanations */}
      <section id="answer-explanations" className="space-y-5 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {isTa ? 'படிப்படியான விடை விளக்கங்கள்' : 'Step-by-Step Answer Explanations'}
            </h2>
            <p className="text-sm text-slate-600">
              {isTa
                ? 'ஒவ்வொரு வினாவிற்கும் பயன்படுத்தப்பட்ட சூத்திரம் மற்றும் முழுத் தீர்வைச் சரிபார்க்கவும்.'
                : 'Check the formula used and full solution steps for each question.'}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {isTa ? `அனைத்தும் (${attempt.details.length})` : `All (${attempt.details.length})`}
            </button>
            <button
              type="button"
              onClick={() => setFilter('wrong')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === 'wrong' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              {isTa ? `தவறு (${attempt.wrongCount})` : `Wrong (${attempt.wrongCount})`}
            </button>
            <button
              type="button"
              onClick={() => setFilter('correct')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === 'correct' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              {isTa ? `சரி (${attempt.correctCount})` : `Correct (${attempt.correctCount})`}
            </button>
            <button
              type="button"
              onClick={() => setFilter('bookmarked')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === 'bookmarked' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              {isTa ? 'சேமித்தவை' : 'Saved'}
            </button>
          </div>
        </div>

        {filteredDetails.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
            {isTa ? 'இந்தப் பிரிவில் வினாக்கள் இல்லை.' : 'No questions match this filter.'}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredDetails.map((detail) => {
              const q = QUESTION_MAP[detail.questionId];
              if (!q) return null;
              const qIndex = attempt.details.findIndex((x) => x.questionId === detail.questionId) + 1;
              const unit = UNITS.find((u) => u.id === q.unitId)!;
              const uDisplay = getUnitDisplay(unit, medium);
              const isBookmarked = bookmarks.includes(q.id);
              const isUnanswered = detail.selectedOptionIndex === null;

              const studentOrigIdx =
                detail.selectedOptionIndex !== null
                  ? detail.optionOrder[detail.selectedOptionIndex]
                  : null;

              return (
                <article
                  key={q.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold">
                      <span className="font-mono text-slate-900">Q{qIndex}</span>
                      <span className="text-slate-300">·</span>
                      <span className={unit.accentText}>{uDisplay.number}: {uDisplay.title}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500">{formatPdfRef(q)}</span>
                      <span className="text-slate-300">·</span>
                      {detail.isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" /> {isTa ? 'சரி' : 'Correct'}
                        </span>
                      ) : isUnanswered ? (
                        <span className="inline-flex items-center gap-1 text-amber-700">
                          <MinusCircle className="w-4 h-4" /> {isTa ? 'பதிலளிக்கவில்லை' : 'Unanswered'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700">
                          <XCircle className="w-4 h-4" /> {isTa ? 'தவறு' : 'Incorrect'}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                        isBookmarked
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isBookmarked ? (isTa ? 'சேமிக்கப்பட்டது' : 'Saved') : isTa ? 'சேமி' : 'Bookmark'}
                    </button>
                  </div>

                  {q.diagramId && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 max-w-xs">
                      <GeometryDiagram diagramId={q.diagramId} />
                    </div>
                  )}

                  <div className="text-base font-medium text-slate-900 leading-relaxed">
                    <MathText text={q.question} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div
                      className={`p-3.5 rounded-xl border ${
                        detail.isCorrect
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : isUnanswered
                          ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                          : 'bg-rose-50/70 border-rose-200 text-rose-950'
                      }`}
                    >
                      <div className="text-xs font-bold mb-1">
                        {isTa ? 'நீங்கள் தேர்ந்தெடுத்த விடை' : 'Your Selected Answer'}
                      </div>
                      {studentOrigIdx !== null && detail.selectedOptionIndex !== null ? (
                        <div>
                          <span className="font-mono font-bold mr-1.5">
                            {letters[detail.selectedOptionIndex]}.
                          </span>
                          <MathText text={q.options[studentOrigIdx]} />
                        </div>
                      ) : (
                        <div className="text-slate-600 italic">
                          {isTa ? 'பதிலளிக்கவில்லை' : 'Not Answered'}
                        </div>
                      )}
                    </div>

                    <div className="p-3.5 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950">
                      <div className="text-xs font-bold mb-1">
                        {isTa ? 'சரியான விடை' : 'Correct Answer'}
                      </div>
                      <div>
                        <span className="font-mono font-bold mr-1.5">
                          {letters[detail.correctOptionIndex]}.
                        </span>
                        <MathText text={q.options[q.correctIndex]} />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-blue-50/60 border border-blue-200/70 p-4 space-y-1.5">
                    <div className="text-xs font-bold text-indigo-800 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {isTa ? 'பயன்படுத்திய சூத்திரம்:' : 'Formula Used:'}{' '}
                      <MathText text={q.formula} />
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <MathText text={q.explanation} />
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

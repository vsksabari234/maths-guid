import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { getQuestionsByUnit } from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Medium, QuizAttempt, StudentProgressState, UnitId } from '../types/quiz';
import { formatDuration } from '../utils/quizFactory';
import { UnitIcon } from './UnitIcon';

interface DashboardViewProps {
  medium: Medium;
  progress: StudentProgressState;
  onSelectUnit: (unitId: UnitId) => void;
  onViewAttempt: (attempt: QuizAttempt) => void;
  onUpdateName: (name: string) => void;
  onResetProgress: () => void;
  onPracticeWrong: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  medium,
  progress,
  onSelectUnit,
  onViewAttempt,
  onUpdateName,
  onResetProgress,
  onPracticeWrong,
}) => {
  const isTa = medium === 'ta';
  const [confirmReset, setConfirmReset] = useState(false);
  const questionsByUnit = getQuestionsByUnit(medium);

  const totalQuizzes = progress.attempts.length;
  const overallScore =
    totalQuizzes > 0
      ? Math.round(progress.attempts.reduce((s, a) => s + a.percentage, 0) / totalQuizzes)
      : 0;

  const completedChapters = UNITS.filter((u) => {
    const up = progress.unitProgress[u.id];
    const total = questionsByUnit[u.id].length;
    return up.quizzesCompleted > 0 && (up.bestPercentage >= 70 || up.masteredIds.length >= Math.ceil(total * 0.7));
  });

  const weakChapters = UNITS.filter((u) => {
    const up = progress.unitProgress[u.id];
    return up.quizzesCompleted > 0 && up.bestPercentage < 60;
  });

  // Recent 8 quiz trend for Learning Progress Chart
  const recentForChart = [...progress.attempts].slice(0, 8).reverse();

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Student Name */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {isTa ? 'மாணவர் கற்றல் தேர்ச்சிப் பலகை (தமிழ் வழி)' : 'Student Learning Dashboard'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isTa
              ? '10-ஆம் வகுப்பு கணிதத்தின் அனைத்து 8 அலகுகளிலும் உங்கள் முன்னேற்றத்தைக் கண்காணிக்கவும்.'
              : 'Track your progress across all 8 independent 10th Standard Mathematics units.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="dash-name" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
            {isTa ? 'மாணவர்:' : 'Student:'}
          </label>
          <input
            id="dash-name"
            type="text"
            value={progress.studentName}
            onChange={(e) => onUpdateName(e.target.value)}
            placeholder="Your Name"
            className="px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-40"
          />
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 transition-colors"
            title="Reset saved progress"
            aria-label="Reset saved progress"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-5">
          <div className="text-xs font-semibold text-blue-700">
            {isTa ? 'முயன்ற தேர்வுகள்' : 'Quizzes Attempted'}
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {totalQuizzes}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {isTa ? 'அலகு & மாதிரித் தேர்வுகள்' : 'Unit & mock exams'}
          </div>
        </div>

        <div className="rounded-2xl bg-violet-50/70 border border-violet-200 p-5">
          <div className="text-xs font-semibold text-violet-700">
            {isTa ? 'ஒட்டுமொத்த மதிப்பெண்' : 'Overall Score'}
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {overallScore}%
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {isTa ? 'தேர்வுகளின் சராசரி' : 'Average across quizzes'}
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5">
          <div className="text-xs font-semibold text-emerald-700">
            {isTa ? 'முடித்த அலகுகள்' : 'Completed Chapters'}
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {completedChapters.length} / 8
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {isTa ? 'தேர்ச்சி ≥ 70%' : 'Score ≥ 70% mastery'}
          </div>
        </div>

        <div className="rounded-2xl bg-orange-50/70 border border-orange-200 p-5">
          <div className="text-xs font-semibold text-orange-700 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5" />
            {isTa ? 'தினசரித் தொடர்ச்சி' : 'Daily Streak'}
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {progress.streakDays}{' '}
            {isTa ? 'நாட்கள்' : progress.streakDays === 1 ? 'Day' : 'Days'}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {isTa ? 'தொடர்ச்சியான தினசரிப் பயிற்சி' : 'Consistent daily study'}
          </div>
        </div>
      </div>

      {/* Learning Progress Chart + Chapter Status Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Learning Progress Chart */}
        <section className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {isTa ? 'கற்றல் முன்னேற்ற வரைபடம்' : 'Learning Progress Chart'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {recentForChart.length > 0
                ? isTa
                  ? 'சமீபத்திய தேர்வுகளின் மதிப்பெண் சதவீதம்'
                  : 'Percentage scores across your most recent quizzes'
                : isTa
                ? 'உங்கள் மதிப்பெண் போக்கைக் காண ஏதேனும் ஒரு தேர்வை எழுதவும்'
                : 'Complete any unit quiz to visualize your score trend'}
            </p>
          </div>

          {recentForChart.length === 0 ? (
            <div className="my-8 rounded-2xl bg-slate-50 border border-slate-200/70 p-8 text-center text-sm text-slate-500">
              {isTa
                ? 'இன்னும் தேர்வுகள் எதுவும் எழுதவில்லை. கீழுள்ள 8 அலகுகளில் ஒன்றைத் தேர்ந்தெடுக்கவும்!'
                : 'No quiz attempts yet. Choose any of the 8 units below to start learning!'}
            </div>
          ) : (
            <div className="mt-6">
              <div className="h-52 flex items-end gap-3 sm:gap-4 pt-6 pb-2 border-b border-slate-200">
                {recentForChart.map((att, idx) => {
                  const barHeight = Math.max(att.percentage, 8);
                  return (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => onViewAttempt(att)}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group focus:outline-none"
                      title={`${att.title}: ${att.percentage}%`}
                    >
                      <span className="text-[11px] font-mono font-bold text-slate-700 tabular-nums">
                        {att.percentage}%
                      </span>
                      <div className="w-full max-w-[44px] flex-1 flex items-end">
                        <div
                          className={`w-full rounded-t-xl transition-all duration-300 group-hover:opacity-85 ${
                            att.percentage >= 75
                              ? 'bg-emerald-400'
                              : att.percentage >= 50
                              ? 'bg-indigo-400'
                              : 'bg-orange-400'
                          }`}
                          style={{ height: `${barHeight}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                        #{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
                <span>{isTa ? 'முந்தையது' : 'Oldest recent'}</span>
                <span>{isTa ? 'விளக்கங்களைக் காண கிளிக் செய்க' : 'Click any bar to inspect explanations'}</span>
                <span>{isTa ? 'சமீபத்தியது' : 'Latest'}</span>
              </div>
            </div>
          )}
        </section>

        {/* Completed & Weak Chapters */}
        <section className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {isTa ? 'அலகு வலிமைச் சுருக்கம்' : 'Chapter Strength Summary'}
            </h2>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-2">
              <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {isTa
                  ? `முடித்த அலகுகள் (${completedChapters.length})`
                  : `Completed Chapters (${completedChapters.length})`}
              </div>
              {completedChapters.length === 0 ? (
                <p className="text-xs text-emerald-700">
                  {isTa
                    ? 'ஒரு அலகில் 70% அல்லது அதற்கு மேல் பெற்றால் அது முடித்ததாகக் குறிக்கப்படும்.'
                    : 'Score 70% or higher in a unit to mark it completed.'}
                </p>
              ) : (
                <div className="text-xs font-medium text-emerald-900 leading-relaxed">
                  {completedChapters
                    .map((u) => {
                      const d = getUnitDisplay(u, medium);
                      return `${d.number}: ${d.title}`;
                    })
                    .join(' · ')}
                </div>
              )}
            </div>

            <div className="rounded-xl bg-orange-50/70 border border-orange-200 p-4 space-y-2">
              <div className="text-xs font-bold text-orange-800 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                {isTa
                  ? `கவனம் தேவை (${weakChapters.length})`
                  : `Needs Focus (${weakChapters.length})`}
              </div>
              {weakChapters.length === 0 ? (
                <p className="text-xs text-orange-800">
                  {totalQuizzes === 0
                    ? isTa
                      ? '60%-க்குக் குறைவான அலகுகள் இங்கே தோன்றும்.'
                      : 'Weak chapters (below 60%) will appear here after you take unit quizzes.'
                    : isTa
                    ? 'சிறப்பு — எந்த அலகும் 60%-க்குக் கீழே இல்லை.'
                    : 'Great job — no attempted unit is currently below 60%.'}
                </p>
              ) : (
                <div className="space-y-2">
                  {weakChapters.map((u) => {
                    const d = getUnitDisplay(u, medium);
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => onSelectUnit(u.id)}
                        className="w-full text-left text-xs font-semibold text-orange-900 hover:underline flex items-center justify-between"
                      >
                        <span>{d.number}: {d.title}</span>
                        <span className="tabular-nums">{progress.unitProgress[u.id].bestPercentage}%</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {progress.wrongQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={onPracticeWrong}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isTa
                  ? `${progress.wrongQuestionIds.length} தவறான வினாக்களைப் பயிற்சி செய்க`
                  : `Practice ${progress.wrongQuestionIds.length} Incorrect Questions`}
              </button>
            )}
          </div>
        </section>
      </div>

      {/* Chapter-Wise Performance (All 8 Independent Units) */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {isTa ? 'அலகு வாரியான செயல்திறன்' : 'Chapter-Wise Performance'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isTa
                ? 'தேர்வுப் பக்கத்திற்குச் செல்ல எந்த அலகையும் கிளிக் செய்யவும்.'
                : 'Click any unit to launch its independent quiz page.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UNITS.map((unit) => {
            const d = getUnitDisplay(unit, medium);
            const totalQ = questionsByUnit[unit.id].length;
            const up = progress.unitProgress[unit.id];
            const masteredPct = Math.round((up.masteredIds.length / totalQ) * 100);

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit.id)}
                className="text-left rounded-xl border border-slate-200 hover:border-indigo-300 bg-slate-50/50 hover:bg-white p-4 transition-all space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-lg ${unit.accentBg} border ${unit.accentBorder} ${unit.accentText} flex items-center justify-center shrink-0`}>
                      <UnitIcon name={unit.iconName} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className={`text-[11px] font-bold ${unit.accentText}`}>{d.number}</div>
                      <div className="text-sm font-bold text-slate-900 truncate">{d.title}</div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-display text-base font-bold text-slate-900 tabular-nums">
                      {up.bestPercentage > 0 ? `${up.bestPercentage}%` : '—'}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {isTa ? 'உயர்ந்த மதிப்பெண்' : 'Best Score'}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1 tabular-nums">
                    <span>
                      {isTa ? 'தேர்ச்சி:' : 'Mastered:'} {up.masteredIds.length}/{totalQ}
                    </span>
                    <span>
                      {isTa ? 'தேர்வுகள்:' : 'Quizzes:'} {up.quizzesCompleted}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200/70 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${unit.barColor} transition-all duration-300`}
                      style={{ width: `${masteredPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Quiz History */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          {isTa ? 'சமீபத்திய தேர்வு வரலாறு' : 'Recent Quiz History'}
        </h2>

        {progress.attempts.length === 0 ? (
          <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-6 text-center text-sm text-slate-500">
            {isTa ? 'இன்னும் எந்தத் தேர்வும் முடிக்கவில்லை.' : 'No quizzes completed yet.'}
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {progress.attempts.slice(0, 12).map((att) => (
              <div
                key={att.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 truncate">{att.title}</span>
                    {att.mode === 'full-mock' && (
                      <Award className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {new Date(att.dateISO).toLocaleString()} · {att.correctCount}/{att.totalQuestions}{' '}
                    {isTa ? 'சரி' : 'correct'} · {isTa ? 'நேரம்' : 'Time'}{' '}
                    {formatDuration(att.timeTakenSeconds)}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`font-display text-base font-bold tabular-nums ${
                      att.percentage >= 70
                        ? 'text-emerald-700'
                        : att.percentage >= 40
                        ? 'text-indigo-700'
                        : 'text-orange-700'
                    }`}
                  >
                    {att.percentage}%
                  </span>
                  <button
                    type="button"
                    onClick={() => onViewAttempt(att)}
                    className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 text-xs font-semibold text-slate-700 hover:text-indigo-800 transition-colors inline-flex items-center gap-1"
                  >
                    {isTa ? 'மீள்பார்வை' : 'Review'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reset Progress Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 shadow-xl space-y-4">
            <h2 id="reset-modal-title" className="font-display text-xl font-bold text-slate-900">
              {isTa ? 'சேமிக்கப்பட்ட அனைத்து முன்னேற்றத்தையும் அழிக்கவா?' : 'Reset All Saved Progress?'}
            </h2>
            <p className="text-sm text-slate-600">
              {isTa
                ? 'இது இந்தச் சாதனத்தில் உள்ள உங்கள் தமிழ் வழி தேர்வு வரலாறு, இயல் தேர்ச்சி மதிப்பெண்கள், தொடர்ச்சி மற்றும் சேமிப்புகளை அழிக்கும்.'
                : 'This will clear your quiz history, unit mastery scores, streak, and bookmarks on this device.'}
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {isTa ? 'ரத்து செய்' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold"
              >
                {isTa ? 'ஆம், அழி' : 'Yes, Reset'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

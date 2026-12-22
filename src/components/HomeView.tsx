import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Flame,
  Languages,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import {
  getAllQuestions,
  getDailyChallengeQuestion,
  getQuestionsByUnit,
} from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Medium, StudentProgressState, UnitId } from '../types/quiz';
import { getTodayDateString } from '../utils/storage';
import { GeometryDiagram } from './GeometryDiagram';
import { HeroMathsIllustration } from './MathIllustrations';
import { MathText } from './MathText';
import { UnitIcon } from './UnitIcon';

interface HomeViewProps {
  medium: Medium;
  onChangeMedium: (medium: Medium) => void;
  progress: StudentProgressState;
  onSelectUnit: (unitId: UnitId) => void;
  onStartQuickTest: () => void;
  onStartRandomQuiz: () => void;
  onStartFullMock: () => void;
  onStartWrongPractice: () => void;
  onOpenBookmarks: () => void;
  onCompleteDailyChallenge: (questionId: string, isCorrect: boolean) => void;
  showUnitsHeaderOnly?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  medium,
  onChangeMedium,
  progress,
  onSelectUnit,
  onStartQuickTest,
  onStartRandomQuiz,
  onStartFullMock,
  onStartWrongPractice,
  onOpenBookmarks,
  onCompleteDailyChallenge,
  showUnitsHeaderOnly = false,
}) => {
  const isTa = medium === 'ta';
  const todayStr = getTodayDateString();
  const activeQuestions = getAllQuestions(medium);
  const questionsByUnit = getQuestionsByUnit(medium);
  const dailyQuestion = getDailyChallengeQuestion(todayStr, medium);
  const dailyUnit = UNITS.find((u) => u.id === dailyQuestion.unitId)!;
  const dailyUnitDisplay = getUnitDisplay(dailyUnit, medium);
  const isDailyDone = progress.dailyChallengeCompletedDates.includes(todayStr);

  const [dailySelected, setDailySelected] = useState<number | null>(null);
  const [dailySubmitted, setDailySubmitted] = useState(false);

  useEffect(() => {
    setDailySelected(null);
    setDailySubmitted(false);
  }, [medium]);

  const totalQuizzes = progress.attempts.length;
  const averageScore =
    totalQuizzes > 0
      ? Math.round(
          progress.attempts.reduce((sum, a) => sum + a.percentage, 0) / totalQuizzes
        )
      : 0;

  const scrollToUnits = () => {
    const el = document.getElementById('units-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDailySubmit = () => {
    if (dailySelected === null) return;
    setDailySubmitted(true);
    onCompleteDailyChallenge(dailyQuestion.id, dailySelected === dailyQuestion.correctIndex);
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section (Shown on Home) */}
      {!showUnitsHeaderOnly && (
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50/90 via-white to-violet-50/80 border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs sm:text-sm font-semibold text-indigo-700 tracking-wide">
                {isTa
                  ? 'தமிழ்நாடு 10-ஆம் வகுப்பு கணிதம் (தமிழ் வழி) · Learn Smart. Practice More. Score Higher.'
                  : 'Tamil Nadu 10th Standard SSLC Mathematics · Learn Smart. Practice More. Score Higher.'}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 leading-[1.15] text-balance">
                {isTa
                  ? 'உங்கள் கணிதக் கற்றல் தளத்திற்கு வரவேற்கிறோம்!'
                  : 'Welcome to Your Maths Learning Space!'}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {isTa
                  ? '10-ஆம் வகுப்பு தமிழ் வழி ஒரு மதிப்பெண் வினாக்களைப் பயிற்சி செய்து உங்கள் தன்னம்பிக்கையை வளர்த்துக் கொள்ளுங்கள். 8 அலகுகளும் படிப்படியான விளக்கங்களுடன்.'
                  : 'Practice 10th Standard Mathematics and improve your confidence. Explore all 8 syllabus units independently with step-by-step explanations and formula cards.'}
              </p>

              {/* Medium Option Selector */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-slate-600 inline-flex items-center gap-1.5">
                  <Languages className="w-4 h-4 text-indigo-600" />
                  {isTa ? 'பயிற்சி வழி:' : 'Select Medium:'}
                </span>
                <div
                  role="group"
                  aria-label="Choose Medium"
                  className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => onChangeMedium('en')}
                    aria-pressed={medium === 'en'}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                      medium === 'en'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    English Medium (125 Qs)
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeMedium('ta')}
                    aria-pressed={medium === 'ta'}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                      medium === 'ta'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    தமிழ் வழி · Shuffled (125 Qs)
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToUnits}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  {isTa ? 'தேர்வைத் தொடங்கு' : 'Start Quiz'}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToUnits}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {isTa ? 'அலகு வாரியாகப் பயிற்சி' : 'Practice by Chapter'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <HeroMathsIllustration />
            </div>
          </div>
        </section>
      )}

      {/* Your Progress Overview Cards */}
      {!showUnitsHeaderOnly && (
        <section aria-labelledby="progress-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="progress-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {isTa ? 'உங்கள் முன்னேற்றம்' : 'Your Progress'}
            </h2>
            <div className="text-sm text-slate-500 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="font-semibold text-slate-700 tabular-nums">
                {progress.streakDays}{' '}
                {isTa ? 'நாட்கள்' : progress.streakDays === 1 ? 'day' : 'days'}
              </span>
              <span>{isTa ? 'தொடர் பயிற்சி' : 'practice streak'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <div className="rounded-2xl bg-blue-50/70 border border-blue-200/80 p-5 sm:p-6">
              <div className="text-xs font-semibold text-blue-700">
                {isTa ? 'மொத்த வினாக்கள்' : 'Total Questions'}
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
                {activeQuestions.length}
              </div>
              <div className="mt-1 text-xs text-slate-600">
                {isTa ? '8 தமிழ் வழி அலகுகளிலும்' : 'Across 8 independent SSLC units'}
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5 sm:p-6">
              <div className="text-xs font-semibold text-emerald-700">
                {isTa ? 'முடித்த தேர்வுகள்' : 'Quizzes Completed'}
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
                {totalQuizzes}
              </div>
              <div className="mt-1 text-xs text-slate-600">
                {isTa ? 'உங்கள் சாதனத்தில் சேமிக்கப்படும்' : 'Saved automatically on this device'}
              </div>
            </div>

            <div className="rounded-2xl bg-violet-50/70 border border-violet-200/80 p-5 sm:p-6">
              <div className="text-xs font-semibold text-violet-700">
                {isTa ? 'சராசரி மதிப்பெண்' : 'Average Score'}
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
                {totalQuizzes > 0 ? `${averageScore}%` : '0%'}
              </div>
              <div className="mt-1 text-xs text-slate-600">
                {isTa
                  ? totalQuizzes > 0
                    ? 'மொத்தத் துல்லிய அளவு'
                    : 'மதிப்பெண் பெற ஒரு தேர்வை எழுதவும்'
                  : totalQuizzes > 0
                  ? 'Overall quiz accuracy'
                  : 'Complete a unit quiz to score'}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Eight Independent Mathematics Units Grid */}
      <section id="units-grid" aria-labelledby="units-heading" className="space-y-5 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 id="units-heading" className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {isTa ? '8 கணித அலகுகள் (தமிழ் வழி)' : '8 Mathematics Units'}
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              {isTa
                ? 'நீங்கள் பதிவேற்றிய தமிழ் வழி Shuffled ஒரு மதிப்பெண் PDF-ல் உள்ள வினாக்கள் மற்றும் விருப்பங்கள் எவ்வித மாற்றமும் இன்றி அமைக்கப்பட்டுள்ளன.'
                : 'Each unit contains exclusively the verified Bookback questions from your uploaded 10th Maths One-Mark PDF.'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Unit Medium Switch"
            className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeMedium('en')}
              aria-pressed={medium === 'en'}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                medium === 'en' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              English Medium
            </button>
            <button
              type="button"
              onClick={() => onChangeMedium('ta')}
              aria-pressed={medium === 'ta'}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                medium === 'ta' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              தமிழ் வழி
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {UNITS.map((unit) => {
            const uDisplay = getUnitDisplay(unit, medium);
            const unitQuestions = questionsByUnit[unit.id];
            const uProg = progress.unitProgress[unit.id];
            const easyCount = unitQuestions.filter((q) => q.difficulty === 'easy').length;
            const medCount = unitQuestions.filter((q) => q.difficulty === 'medium').length;
            const hardCount = unitQuestions.filter((q) => q.difficulty === 'hard').length;
            const masteredPct =
              unitQuestions.length > 0
                ? Math.round((uProg.masteredIds.length / unitQuestions.length) * 100)
                : 0;

            return (
              <article
                key={unit.id}
                onClick={() => onSelectUnit(unit.id)}
                className="group cursor-pointer rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 shadow-xs hover:shadow-md transition-all duration-200 p-5 flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl ${unit.accentBg} border ${unit.accentBorder} ${unit.accentText} flex items-center justify-center shrink-0`}
                    >
                      <UnitIcon name={unit.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums pt-1">
                      {unitQuestions.length} {isTa ? 'வினாக்கள்' : 'Qs'}
                    </span>
                  </div>

                  <div>
                    <div className={`text-xs font-semibold ${unit.accentText}`}>
                      {uDisplay.number}
                    </div>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                      {uDisplay.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {uDisplay.description}
                    </p>
                  </div>

                  <div className="text-xs text-slate-500 tabular-nums">
                    {isTa
                      ? `எளிது ${easyCount} · நடுத்தரம் ${medCount} · கடினம் ${hardCount}`
                      : `Easy ${easyCount} · Medium ${medCount} · Hard ${hardCount}`}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500">
                        {isTa ? 'அலகுத் தேர்ச்சி' : 'Chapter Mastery'}
                      </span>
                      <span className="font-semibold text-slate-700 tabular-nums">
                        {masteredPct}%
                        {uProg.bestPercentage > 0 &&
                          (isTa ? ` · உயர்வு ${uProg.bestPercentage}%` : ` · Best ${uProg.bestPercentage}%`)}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${unit.barColor} transition-all duration-300`}
                        style={{ width: `${masteredPct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectUnit(unit.id);
                    }}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-indigo-700 bg-indigo-50/80 hover:bg-indigo-600 hover:text-white rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    {isTa ? 'பயிற்சியைத் தொடங்கு' : 'Start Practice'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Daily Maths Challenge Section */}
      {!showUnitsHeaderOnly && (
        <section aria-labelledby="daily-heading" className="rounded-3xl bg-gradient-to-br from-orange-50/70 via-white to-amber-50/60 border border-orange-200/80 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-orange-200/60">
            <div>
              <div className="text-xs font-semibold text-orange-700 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                {isTa ? `தினசரி கணிதச் சவால் · ${todayStr}` : `Daily Maths Challenge · ${todayStr}`}
              </div>
              <h2 id="daily-heading" className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
                {isTa
                  ? `இன்றைய ஒரு மதிப்பெண் வினா (${dailyUnitDisplay.number}: ${dailyUnitDisplay.title})`
                  : `Today's One-Mark Problem (${dailyUnitDisplay.number}: ${dailyUnitDisplay.title})`}
              </h2>
            </div>

            {isDailyDone && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                {isTa ? 'இன்று முடித்துவிட்டீர்கள்' : 'Completed Today'}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-5">
            {dailyQuestion.diagramId && (
              <div className="rounded-2xl bg-white border border-slate-200 p-4 max-w-sm">
                <GeometryDiagram diagramId={dailyQuestion.diagramId} />
              </div>
            )}

            <div className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
              <MathText text={dailyQuestion.question} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dailyQuestion.options.map((opt, idx) => {
                const letters = ['A', 'B', 'C', 'D'];
                const isSelected = dailySelected === idx;
                const isCorrect = idx === dailyQuestion.correctIndex;

                let btnStyle = 'bg-white border-slate-200 hover:border-indigo-300 text-slate-800';
                if (dailySubmitted) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    btnStyle = 'bg-white/70 border-slate-200 text-slate-500';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-indigo-50 border-indigo-500 text-indigo-900 ring-1 ring-indigo-500';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={dailySubmitted}
                    onClick={() => setDailySelected(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 ${btnStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                      {letters[idx]}
                    </span>
                    <span className="text-sm font-medium">
                      <MathText text={opt} />
                    </span>
                  </button>
                );
              })}
            </div>

            {!dailySubmitted ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={dailySelected === null}
                  onClick={handleDailySubmit}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap"
                >
                  {isTa ? 'விடையைச் சரிபார்' : 'Check Answer'}
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  {dailySelected === dailyQuestion.correctIndex ? (
                    <span className="text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />{' '}
                      {isTa ? 'சரியான விடை! உங்கள் தொடர்ச்சி பதிவானது.' : 'Correct! Your streak is active.'}
                    </span>
                  ) : (
                    <span className="text-rose-700 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" />{' '}
                      {isTa ? 'தவறான விடை. கீழுள்ள விளக்கத்தைப் பார்க்கவும்.' : 'Incorrect. Review the solution below.'}
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-indigo-700">
                  {isTa ? 'சூத்திரம்: ' : 'Formula: '}
                  <MathText text={dailyQuestion.formula} />
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <MathText text={dailyQuestion.explanation} />
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Optional Assessment & Revision Tools */}
      <section aria-labelledby="tools-heading" className="space-y-4">
        <div>
          <h2 id="tools-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {isTa ? 'மாதிரித் தேர்வுகள் & திருப்புதல்' : 'Mock Exams & Revision Modes'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {isTa
              ? 'அனைத்து 8 அலகுகளிலிருந்தும் கலந்து பயிற்சி செய்ய உதவும் சிறப்புத் தேர்வுகள்.'
              : 'Optional multi-unit tests and targeted revision sets to complement your unit-by-unit practice.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={onStartFullMock}
            className="text-left rounded-2xl bg-indigo-50/70 hover:bg-indigo-50 border border-indigo-200 p-5 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-indigo-200 text-indigo-700 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-900 group-hover:text-indigo-700">
              {isTa ? 'முழு மாதிரித் தேர்வு' : 'Full Mock Test'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {isTa
                ? '8 அலகுகளிலிருந்தும் 50 வினாக்கள், 50 நிமிட நேரம் மற்றும் பாராட்டுச் சான்றிதழ்.'
                : '50 questions across all 8 units with a 50-minute timer and completion certificate.'}
            </p>
          </button>

          <button
            type="button"
            onClick={onStartQuickTest}
            className="text-left rounded-2xl bg-sky-50/70 hover:bg-sky-50 border border-sky-200 p-5 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-sky-200 text-sky-700 flex items-center justify-center">
              <Timer className="w-5 h-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
              {isTa ? 'விரைவுத் தேர்வு (10 வினாக்கள்)' : 'Quick Test (10 Qs)'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {isTa
                ? 'தினசரிப் பயிற்சிக்கான 10 நிமிட விரைவுக் கலப்பு வினாத் தேர்வு.'
                : 'Fast 10-minute mixed sprint for daily warm-ups before school or exams.'}
            </p>
          </button>

          <button
            type="button"
            onClick={onStartRandomQuiz}
            className="text-left rounded-2xl bg-violet-50/70 hover:bg-violet-50 border border-violet-200 p-5 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-violet-200 text-violet-700 flex items-center justify-center">
              <Shuffle className="w-5 h-5" />
            </div>
            <h3 className="mt-3.5 font-display text-base font-bold text-slate-900 group-hover:text-violet-700">
              {isTa ? 'சீரற்ற வினாத் தேர்வு' : 'Optional Random Quiz'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {isTa
                ? 'முழுப் பாடத்திட்டத்திலிருந்தும் 20 கலப்பு வினாக்கள் கொண்ட திருப்புதல் தேர்வு.'
                : '20 shuffled questions sampled across the syllabus for surprise revision.'}
            </p>
          </button>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-emerald-800 tabular-nums">
                  {progress.wrongQuestionIds.length} {isTa ? 'தவறுகள்' : 'to fix'}
                </span>
              </div>
              <h3 className="mt-3.5 font-display text-base font-bold text-slate-900">
                {isTa ? 'தவறான & சேமித்தவை' : 'Incorrect & Saved'}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={progress.wrongQuestionIds.length === 0}
                onClick={onStartWrongPractice}
                className="flex-1 py-2 px-3 text-xs font-semibold rounded-xl bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap flex items-center justify-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {isTa ? 'சரிசெய்' : 'Fix Mistakes'}
              </button>
              <button
                type="button"
                onClick={onOpenBookmarks}
                className="py-2 px-3 text-xs font-semibold rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap flex items-center gap-1"
              >
                <Bookmark className="w-3.5 h-3.5" />
                {progress.bookmarks.length}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

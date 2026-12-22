import React from 'react';
import { Bookmark, Play, Trash2 } from 'lucide-react';
import { QUESTION_MAP, formatPdfRef } from '../data/questionBank';
import { UNITS, getUnitDisplay } from '../data/units';
import { Medium, StudentProgressState } from '../types/quiz';
import { GeometryDiagram } from './GeometryDiagram';
import { MathText } from './MathText';

interface BookmarksViewProps {
  medium: Medium;
  progress: StudentProgressState;
  onToggleBookmark: (questionId: string) => void;
  onPracticeBookmarks: () => void;
  onGoToUnits: () => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  medium,
  progress,
  onToggleBookmark,
  onPracticeBookmarks,
  onGoToUnits,
}) => {
  const isTa = medium === 'ta';
  const bookmarkedQuestions = progress.bookmarks
    .map((id) => QUESTION_MAP[id])
    .filter(Boolean);

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {isTa ? 'சேமித்த வினாக்கள் (தமிழ் வழி)' : 'Bookmarked Questions'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isTa
              ? 'தேர்வு நேரத்தில் விரைவாகப் பார்வையிட முக்கியமான ஒரு மதிப்பெண் வினாக்களைச் சேமிக்கவும்.'
              : 'Save important one-mark questions during any quiz for quick last-minute exam revision.'}
          </p>
        </div>

        {bookmarkedQuestions.length > 0 && (
          <button
            type="button"
            onClick={onPracticeBookmarks}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4" />
            {isTa
              ? `சேமித்தவற்றைப் பயிற்சி செய் (${bookmarkedQuestions.length})`
              : `Practice Saved (${bookmarkedQuestions.length})`}
          </button>
        )}
      </div>

      {bookmarkedQuestions.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {isTa ? 'சேமித்த வினாக்கள் எதுவுமில்லை' : 'No bookmarks yet'}
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {isTa
              ? 'எந்தவொரு வினாவையும் இங்கே சேமிக்க தேர்வு அல்லது விடைப் பக்கத்தில் உள்ள சேமி பொத்தானைக் கிளிக் செய்யவும்.'
              : 'Click the bookmark icon on any question while taking a quiz or reviewing answers to save it here.'}
          </p>
          <button
            type="button"
            onClick={onGoToUnits}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
          >
            {isTa ? '8 அலகுகளைப் பார்க்க' : 'Explore 8 Units'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarkedQuestions.map((q) => {
            const unit = UNITS.find((u) => u.id === q.unitId)!;
            const d = getUnitDisplay(unit, medium);
            const letters = ['A', 'B', 'C', 'D'];
            return (
              <article
                key={q.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs font-semibold text-slate-500">
                    <span className={unit.accentText}>{d.number}: {d.title}</span>
                    <span> · {formatPdfRef(q)} · {q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label="Remove bookmark"
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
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

                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 text-sm text-emerald-900">
                  <span className="font-bold">
                    {isTa ? `விடை (${letters[q.correctIndex]}): ` : `Answer (${letters[q.correctIndex]}): `}
                  </span>
                  <MathText text={q.options[q.correctIndex]} />
                </div>

                <div className="text-xs font-semibold text-indigo-700">
                  {isTa ? 'சூத்திரம்: ' : 'Formula: '}
                  <MathText text={q.formula} />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <MathText text={q.explanation} />
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

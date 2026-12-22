import React, { useState } from 'react';
import { Award, Printer, X } from 'lucide-react';
import { Medium, QuizAttempt } from '../types/quiz';
import { BrandSparkMark } from './MathIllustrations';

interface CertificateModalProps {
  attempt: QuizAttempt;
  medium: Medium;
  studentName: string;
  onUpdateName: (name: string) => void;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  attempt,
  medium,
  studentName,
  onUpdateName,
  onClose,
}) => {
  const isTa = medium === 'ta';
  const [nameInput, setNameInput] = useState(studentName);

  const handleSaveName = (val: string) => {
    setNameInput(val);
    onUpdateName(val);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
    >
      <div className="w-full max-w-3xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-6">
        {/* Controls bar (hidden in print) */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2">
            <label htmlFor="cert-student-name" className="text-xs font-semibold text-slate-600">
              {isTa ? 'மாணவர் பெயர்:' : 'Student Name:'}
            </label>
            <input
              id="cert-student-name"
              type="text"
              value={nameInput}
              onChange={(e) => handleSaveName(e.target.value)}
              placeholder="Enter your name"
              className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Surface */}
        <div className="p-6 sm:p-10 bg-gradient-to-br from-blue-50/70 via-white to-violet-50/70">
          <div className="rounded-2xl border-2 border-indigo-200 bg-white p-8 sm:p-12 text-center space-y-6">
            <div className="flex items-center justify-center gap-2.5">
              <BrandSparkMark className="w-8 h-8" />
              <span className="font-display text-xl font-bold tracking-tight text-slate-900">
                MATHSPARK
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold tracking-widest uppercase text-indigo-600">
                Certificate of Achievement
              </div>
              <h2 id="cert-title" className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {isTa
                  ? '10-ஆம் வகுப்பு கணிதம் முழு மாதிரித் தேர்வு (தமிழ் வழி)'
                  : '10th Standard SSLC Mathematics Mock Test'}
              </h2>
            </div>

            <div className="py-2 space-y-2">
              <p className="text-sm text-slate-600">This certificate is proudly presented to</p>
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-indigo-700">
                {nameInput.trim() || 'Student'}
              </div>
              <p className="text-sm text-slate-600 max-w-lg mx-auto">
                for successfully completing the comprehensive 50-question Tamil Nadu 10th Standard
                Mathematics Full Mock Examination ({isTa ? 'Tamil Medium' : 'English Medium'}) covering all 8 syllabus units.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-2">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <div className="font-display text-xl font-bold text-emerald-800 tabular-nums">
                  {attempt.percentage}%
                </div>
                <div className="text-[11px] font-semibold text-emerald-700">Final Score</div>
              </div>
              <div className="rounded-xl bg-blue-50 border border-blue-200 p-3">
                <div className="font-display text-xl font-bold text-blue-800 tabular-nums">
                  {attempt.correctCount}/{attempt.totalQuestions}
                </div>
                <div className="text-[11px] font-semibold text-blue-700">Marks</div>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3">
                <div className="flex items-center justify-center text-amber-700 mb-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-semibold text-amber-800">
                  {new Date(attempt.dateISO).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Learn Smart. Practice More. Score Higher.</span>
              <span>MATHSPARK Learning Platform</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

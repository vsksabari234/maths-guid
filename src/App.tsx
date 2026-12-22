import React, { useState } from 'react';
import { BookmarksView } from './components/BookmarksView';
import { CertificateModal } from './components/CertificateModal';
import { DashboardView } from './components/DashboardView';
import { ActiveRoute, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { QuizPlayer } from './components/QuizPlayer';
import { ResultsView } from './components/ResultsView';
import { UnitDetailView } from './components/UnitDetailView';
import { Medium, QuizAttempt, QuizConfig, StudentProgressState, UnitId } from './types/quiz';
import {
  buildBookmarkPracticeQuiz,
  buildFullMockTest,
  buildQuickTestQuiz,
  buildRandomQuiz,
  buildUnitChapterTest,
  buildUnitWrongReviewQuiz,
  buildWrongPracticeQuiz,
} from './utils/quizFactory';
import {
  loadMedium,
  loadProgress,
  markDailyChallengeCompleted,
  recordQuizAttempt,
  resetAllProgress,
  saveMedium,
  toggleQuestionBookmark,
  updateStudentName,
} from './utils/storage';

export default function App() {
  const [medium, setMedium] = useState<Medium>(() => loadMedium());
  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgress(loadMedium()));
  const [route, setRoute] = useState<ActiveRoute>('home');
  const [selectedUnitId, setSelectedUnitId] = useState<UnitId>(1);
  const [activeQuiz, setActiveQuiz] = useState<QuizConfig | null>(null);
  const [activeResult, setActiveResult] = useState<QuizAttempt | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);

  const handleChangeMedium = (nextMedium: Medium) => {
    if (nextMedium === medium) return;
    saveMedium(nextMedium);
    setMedium(nextMedium);
    setProgress(loadProgress(nextMedium));
    setActiveQuiz(null);
    setActiveResult(null);
    setShowCertificate(false);
    if (route === 'quiz' || route === 'results') {
      setRoute('home');
    }
  };

  const navigateTo = (nextRoute: ActiveRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUnit = (unitId: UnitId) => {
    setSelectedUnitId(unitId);
    navigateTo('unit-detail');
  };

  const launchQuiz = (config: QuizConfig | null) => {
    if (!config || config.questions.length === 0) return;
    setActiveQuiz(config);
    setActiveResult(null);
    navigateTo('quiz');
  };

  const handleSubmitQuiz = (attempt: QuizAttempt) => {
    const nextProgress = recordQuizAttempt(progress, attempt, medium);
    setProgress(nextProgress);
    setActiveResult(attempt);
    navigateTo('results');
  };

  const handleRetryQuiz = () => {
    if (activeQuiz) {
      launchQuiz({ ...activeQuiz });
    } else if (activeResult?.unitId) {
      handleSelectUnit(activeResult.unitId);
    } else {
      navigateTo('units');
    }
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => toggleQuestionBookmark(prev, questionId, medium));
  };

  const handleDailyChallengeComplete = (questionId: string, isCorrect: boolean) => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    setProgress((prev) => markDailyChallengeCompleted(prev, `${y}-${m}-${d}`, isCorrect, questionId, medium));
  };

  const handleViewAttempt = (attempt: QuizAttempt) => {
    setActiveResult(attempt);
    navigateTo('results');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-slate-900">
      <Header
        activeRoute={route}
        medium={medium}
        onChangeMedium={handleChangeMedium}
        onNavigate={navigateTo}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {route === 'home' && (
          <HomeView
            medium={medium}
            onChangeMedium={handleChangeMedium}
            progress={progress}
            onSelectUnit={handleSelectUnit}
            onStartQuickTest={() => launchQuiz(buildQuickTestQuiz(undefined, medium))}
            onStartRandomQuiz={() => launchQuiz(buildRandomQuiz(20, medium))}
            onStartFullMock={() => launchQuiz(buildFullMockTest(medium))}
            onStartWrongPractice={() => launchQuiz(buildWrongPracticeQuiz(progress.wrongQuestionIds, medium))}
            onOpenBookmarks={() => navigateTo('bookmarks')}
            onCompleteDailyChallenge={handleDailyChallengeComplete}
          />
        )}

        {route === 'units' && (
          <HomeView
            medium={medium}
            onChangeMedium={handleChangeMedium}
            progress={progress}
            onSelectUnit={handleSelectUnit}
            onStartQuickTest={() => launchQuiz(buildQuickTestQuiz(undefined, medium))}
            onStartRandomQuiz={() => launchQuiz(buildRandomQuiz(20, medium))}
            onStartFullMock={() => launchQuiz(buildFullMockTest(medium))}
            onStartWrongPractice={() => launchQuiz(buildWrongPracticeQuiz(progress.wrongQuestionIds, medium))}
            onOpenBookmarks={() => navigateTo('bookmarks')}
            onCompleteDailyChallenge={handleDailyChallengeComplete}
            showUnitsHeaderOnly
          />
        )}

        {route === 'unit-detail' && (
          <UnitDetailView
            unitId={selectedUnitId}
            medium={medium}
            progress={progress}
            onBack={() => navigateTo('units')}
            onStartChapterTest={(uid, opts) => launchQuiz(buildUnitChapterTest(uid, opts, medium))}
            onStartUnitQuickTest={(uid) => launchQuiz(buildQuickTestQuiz(uid, medium))}
            onStartWrongReview={(uid) =>
              launchQuiz(buildUnitWrongReviewQuiz(uid, progress.unitProgress[uid].wrongIds, medium))
            }
            onViewAttemptResults={handleViewAttempt}
          />
        )}

        {route === 'quiz' && activeQuiz && (
          <QuizPlayer
            config={activeQuiz}
            medium={medium}
            bookmarks={progress.bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onSubmitQuiz={handleSubmitQuiz}
            onCancelQuiz={() => {
              if (activeQuiz.unitId) {
                setSelectedUnitId(activeQuiz.unitId);
                navigateTo('unit-detail');
              } else {
                navigateTo('home');
              }
            }}
          />
        )}

        {route === 'results' && activeResult && (
          <ResultsView
            attempt={activeResult}
            medium={medium}
            bookmarks={progress.bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onRetryQuiz={handleRetryQuiz}
            onBackToDashboard={() => navigateTo('dashboard')}
            onBackToUnit={(uid) => handleSelectUnit(uid)}
            onOpenCertificate={() => setShowCertificate(true)}
          />
        )}

        {route === 'dashboard' && (
          <DashboardView
            medium={medium}
            progress={progress}
            onSelectUnit={handleSelectUnit}
            onViewAttempt={handleViewAttempt}
            onUpdateName={(name) => setProgress((prev) => updateStudentName(prev, name, medium))}
            onResetProgress={() => setProgress(resetAllProgress(medium))}
            onPracticeWrong={() => launchQuiz(buildWrongPracticeQuiz(progress.wrongQuestionIds, medium))}
          />
        )}

        {route === 'bookmarks' && (
          <BookmarksView
            medium={medium}
            progress={progress}
            onToggleBookmark={handleToggleBookmark}
            onPracticeBookmarks={() => launchQuiz(buildBookmarkPracticeQuiz(progress.bookmarks, medium))}
            onGoToUnits={() => navigateTo('units')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6 mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {medium === 'ta'
              ? 'MATHSPARK · தமிழ்நாடு 10-ஆம் வகுப்பு கணிதம் பயிற்சித் தளம் (தமிழ் வழி)'
              : 'MATHSPARK · Tamil Nadu 10th Standard Mathematics Practice Platform'}
          </span>
          <span>Learn Smart. Practice More. Score Higher.</span>
        </div>
      </footer>

      {showCertificate && activeResult && (
        <CertificateModal
          attempt={activeResult}
          medium={medium}
          studentName={progress.studentName}
          onUpdateName={(name) => setProgress((prev) => updateStudentName(prev, name, medium))}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
}

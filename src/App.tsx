import { useEffect, useState } from 'react';
import { CHAPTERS, getChapterById } from './data/index';
import type {
  AppView,
  Chapter,
  ChapterTab,
  SavedAttempt,
  StudentInfo,
  StudyHubMode,
} from './types';
import { calculateTestResult } from './utils/quizLogic';
import {
  clearAllAttempts,
  deleteAttempt,
  loadLastStudentInfo,
  loadSavedAttempts,
  saveAttempt,
  saveLastStudentInfo,
} from './utils/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ChapterView } from './components/ChapterView';
import { StudyHubView } from './components/StudyHubView';
import { StudentEntryModal } from './components/StudentEntryModal';
import { QuizView } from './components/QuizView';
import { ReportCardView } from './components/ReportCardView';
import { SavedScoresView } from './components/SavedScoresView';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [chapterTab, setChapterTab] = useState<ChapterTab>('mcq');
  const [studyHubMode, setStudyHubMode] = useState<StudyHubMode>('short');
  const [savedAttempts, setSavedAttempts] = useState<SavedAttempt[]>(() =>
    loadSavedAttempts()
  );
  const [lastStudent, setLastStudent] = useState<StudentInfo>(() =>
    loadLastStudentInfo()
  );
  const [activeStudent, setActiveStudent] = useState<StudentInfo>({
    name: '',
    schoolName: '',
    rollNo: '',
  });
  const [activeAttempt, setActiveAttempt] = useState<SavedAttempt | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalChapterId, setModalChapterId] = useState<string>(CHAPTERS[0].id);
  const [allowChapterPick, setAllowChapterPick] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view, activeChapterId]);

  const activeChapter = getChapterById(activeChapterId) ?? CHAPTERS[0];
  const reportChapter =
    (activeAttempt && getChapterById(activeAttempt.chapterId)) ?? activeChapter;

  const openStudentModal = (chapter: Chapter, canPickChapter = false) => {
    setModalChapterId(chapter.id);
    setAllowChapterPick(canPickChapter);
    setModalOpen(true);
  };

  const handleConfirmStart = (chapter: Chapter, student: StudentInfo) => {
    setModalOpen(false);
    setActiveChapterId(chapter.id);
    setActiveStudent(student);
    setLastStudent(student);
    saveLastStudentInfo(student);
    setView('quiz');
  };

  const handleQuizSubmit = (
    answers: Record<number, number>,
    durationSeconds: number
  ) => {
    const result = calculateTestResult(
      activeChapter,
      answers,
      activeStudent,
      durationSeconds
    );
    const updated = saveAttempt(result);
    setSavedAttempts(updated);
    setActiveAttempt(result);
    setView('report');
  };

  const handleViewAttempt = (attempt: SavedAttempt) => {
    setActiveAttempt(attempt);
    setActiveChapterId(attempt.chapterId);
    setView('report');
  };

  const handleDeleteAttempt = (attemptId: string) => {
    const updated = deleteAttempt(attemptId);
    setSavedAttempts(updated);
    if (activeAttempt?.id === attemptId) {
      setActiveAttempt(null);
    }
  };

  const handleClearAll = () => {
    const updated = clearAllAttempts();
    setSavedAttempts(updated);
    setActiveAttempt(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50/40 via-slate-50 to-teal-50/30 text-slate-900">
      <Header
        currentView={view}
        studyHubMode={studyHubMode}
        savedCount={savedAttempts.length}
        onNavigateHome={() => setView('home')}
        onNavigateStudyHub={(mode) => {
          setStudyHubMode(mode);
          setView('study-hub');
        }}
        onNavigateScores={() => setView('scores')}
        onStartQuickTest={() => openStudentModal(activeChapter, true)}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {view === 'home' && (
          <HomeView
            chapters={CHAPTERS}
            savedAttempts={savedAttempts}
            onOpenChapter={(chapter, tab) => {
              setActiveChapterId(chapter.id);
              setChapterTab(tab);
              setView('chapter');
            }}
            onStartTest={(chapter) => openStudentModal(chapter, false)}
            onOpenStudyHub={(mode) => {
              setStudyHubMode(mode);
              setView('study-hub');
            }}
            onOpenScores={() => setView('scores')}
          />
        )}

        {view === 'chapter' && (
          <ChapterView
            chapter={activeChapter}
            activeTab={chapterTab}
            savedAttempts={savedAttempts}
            onTabChange={setChapterTab}
            onBackHome={() => setView('home')}
            onStartTest={(chapter) => openStudentModal(chapter, false)}
            onViewAttempt={handleViewAttempt}
          />
        )}

        {view === 'study-hub' && (
          <StudyHubView
            chapters={CHAPTERS}
            mode={studyHubMode}
            onModeChange={setStudyHubMode}
            onStartTest={(chapter) => openStudentModal(chapter, false)}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            chapter={activeChapter}
            student={activeStudent}
            onSubmit={handleQuizSubmit}
            onExit={() => setView('chapter')}
          />
        )}

        {view === 'report' && activeAttempt && (
          <ReportCardView
            attempt={activeAttempt}
            chapter={reportChapter}
            onRetake={(chapter) => openStudentModal(chapter, false)}
            onBackHome={() => setView('home')}
            onOpenScores={() => setView('scores')}
          />
        )}

        {view === 'scores' && (
          <SavedScoresView
            attempts={savedAttempts}
            chapters={CHAPTERS}
            onViewAttempt={handleViewAttempt}
            onDeleteAttempt={handleDeleteAttempt}
            onClearAll={handleClearAll}
            onStartFirstTest={() => openStudentModal(CHAPTERS[0], true)}
          />
        )}
      </main>

      <Footer />

      <StudentEntryModal
        isOpen={modalOpen}
        chapters={CHAPTERS}
        selectedChapterId={modalChapterId}
        initialStudent={lastStudent}
        allowChapterPick={allowChapterPick}
        onClose={() => setModalOpen(false)}
        onConfirmStart={handleConfirmStart}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eraser,
  Grid2x2,
  Send,
  X,
} from 'lucide-react';
import type { Chapter, StudentInfo } from '../types';
import { ACCENT_STYLES } from '../utils/accentStyles';
import { OPTION_LABELS_ODIA, formatDuration } from '../utils/quizLogic';

interface QuizViewProps {
  chapter: Chapter;
  student: StudentInfo;
  onSubmit: (answers: Record<number, number>, durationSeconds: number) => void;
  onExit: () => void;
}

export function QuizView({ chapter, student, onSubmit, onExit }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showMobilePalette, setShowMobilePalette] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const accent = ACCENT_STYLES[chapter.accent];
  const questions = chapter.mcqs;
  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = total - answeredCount;
  const progressPercent = Math.round((answeredCount / total) * 100);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleClearSelection = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const goPrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const jumpTo = (index: number) => {
    setCurrentIndex(index);
    setShowMobilePalette(false);
  };

  const confirmFinalSubmit = () => {
    setShowSubmitConfirm(false);
    onSubmit(answers, elapsedSeconds);
  };

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Quiz Top Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className={`text-xs font-bold ${accent.text}`}>
              {chapter.numberLabel} · {student.name} (Roll: {student.rollNo})
            </p>
            <h1 className="font-display font-bold text-slate-900 text-lg sm:text-xl truncate">
              {chapter.titleOdia}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold tabular-nums">
              <Clock className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              {formatDuration(elapsedSeconds)}
            </div>
            <button
              type="button"
              onClick={() => setShowMobilePalette((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold cursor-pointer"
              aria-expanded={showMobilePalette}
            >
              <Grid2x2 className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                {answeredCount}/{total}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              ବାହାରକୁ ଯାଆନ୍ତୁ
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
            <span>
              ଉତ୍ତର ଦିଆଯାଇଛି: <strong className="text-emerald-700">{answeredCount}</strong> /{' '}
              {total}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${accent.gradient} transition-all duration-200`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Split: Question Card + 50-Number Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Card */}
        <section
          aria-label={`Question ${currentIndex + 1} of ${total}`}
          className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg ${accent.softBg} ${accent.text} text-xs sm:text-sm font-bold tabular-nums`}
            >
              ପ୍ରଶ୍ନ {currentIndex + 1} / {total}
            </span>
            {selectedOption !== undefined && (
              <button
                type="button"
                onClick={handleClearSelection}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
              >
                <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                ଉତ୍ତର ହଟାନ୍ତୁ
              </button>
            )}
          </div>

          <h2 className="text-lg sm:text-2xl font-bold text-slate-900 leading-relaxed">
            {currentQuestion.question}
          </h2>

          {/* 4 Options */}
          <div className="grid grid-cols-1 gap-3" role="radiogroup" aria-label="Answer options">
            {currentQuestion.options.map((optionText, optIdx) => {
              const isSelected = selectedOption === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left flex items-center gap-3.5 p-4 rounded-2xl border-2 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? `${accent.border} ${accent.softBg} shadow-sm`
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                      isSelected
                        ? `${accent.iconBg}`
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {OPTION_LABELS_ODIA[optIdx]}
                  </span>
                  <span
                    className={`text-sm sm:text-base leading-relaxed flex-1 ${
                      isSelected ? 'font-bold text-slate-900' : 'font-medium text-slate-800'
                    }`}
                  >
                    {optionText}
                  </span>
                  {isSelected && (
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 ${accent.text}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed text-sm font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              ପୂର୍ବବର୍ତ୍ତୀ
            </button>

            <div className="flex items-center gap-2.5">
              {currentIndex < total - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer ${accent.button}`}
                >
                  ପରବର୍ତ୍ତୀ
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  ପରୀକ୍ଷା ଦାଖଲ କରନ୍ତୁ
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Desktop Question Palette */}
        <aside className="hidden lg:block lg:col-span-4 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sticky top-20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-slate-900 text-base">
              ପ୍ରଶ୍ନ ପ୍ୟାଲେଟ୍ ({total})
            </h3>
            <span className="text-xs font-semibold text-emerald-700 tabular-nums">
              {answeredCount} ଟି ଉତ୍ତରିତ
            </span>
          </div>

          <div className="grid grid-cols-5 xl:grid-cols-10 gap-1.5 max-h-[420px] overflow-y-auto pr-0.5 palette-scroll">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`Question ${idx + 1}${isAnswered ? ', answered' : ', unanswered'}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`h-9 rounded-lg text-xs font-bold tabular-nums transition-all duration-100 cursor-pointer border ${
                    isCurrent
                      ? 'bg-indigo-600 text-white border-indigo-700 ring-2 ring-indigo-300'
                      : isAnswered
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-indigo-600" aria-hidden="true" />
              ବର୍ତ୍ତମାନ
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-emerald-100 border border-emerald-400" aria-hidden="true" />
              ଉତ୍ତରିତ ({answeredCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300" aria-hidden="true" />
              ବାକି ({unansweredCount})
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowSubmitConfirm(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            ପରୀକ୍ଷା ଦାଖଲ କରନ୍ତୁ (Submit)
          </button>
        </aside>
      </div>

      {/* Mobile Submit Footer Bar (compact <= 72px) */}
      <div className="lg:hidden sticky bottom-2 z-30">
        <button
          type="button"
          onClick={() => setShowSubmitConfirm(true)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          ପରୀକ୍ଷା ଦାଖଲ କରନ୍ତୁ ({answeredCount}/{total} ଉତ୍ତରିତ)
        </button>
      </div>

      {/* Mobile Palette Drawer */}
      {showMobilePalette && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMobilePalette(false);
          }}
        >
          <div className="w-full max-h-[75vh] bg-white rounded-t-3xl p-5 space-y-4 overflow-y-auto shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-slate-900 text-lg">
                ପ୍ରଶ୍ନ ପ୍ୟାଲେଟ୍ ({answeredCount}/{total})
              </h3>
              <button
                type="button"
                onClick={() => setShowMobilePalette(false)}
                className="h-9 w-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer"
                aria-label="Close question palette"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    className={`h-10 rounded-xl text-xs font-bold tabular-nums border cursor-pointer ${
                      isCurrent
                        ? 'bg-indigo-600 text-white border-indigo-700'
                        : isAnswered
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4 animate-scale-in">
            <div className="flex items-start gap-3">
              <span
                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                  unansweredCount > 0
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {unansweredCount > 0 ? (
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <div>
                <h2 id="submit-confirm-title" className="font-display font-bold text-lg text-slate-900">
                  ପରୀକ୍ଷା ଦାଖଲ କରିବେ କି?
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed tabular-nums">
                  ଆପଣ <strong>{total}</strong> ଟି ପ୍ରଶ୍ନ ମଧ୍ୟରୁ{' '}
                  <strong className="text-emerald-700">{answeredCount}</strong> ଟିର ଉତ୍ତର ଦେଇଛନ୍ତି
                  {unansweredCount > 0 ? (
                    <>
                      {' '}ଏବଂ <strong className="text-amber-700">{unansweredCount}</strong> ଟି ବାକି ଅଛି।
                    </>
                  ) : (
                    '।'
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold cursor-pointer"
              >
                ପୁଣି ଯାଞ୍ଚ କରନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={confirmFinalSubmit}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm cursor-pointer"
              >
                ହଁ, ଦାଖଲ କରନ୍ତୁ (Submit)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-confirm-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4 animate-scale-in">
            <h2 id="exit-confirm-title" className="font-display font-bold text-lg text-slate-900">
              ପରୀକ୍ଷାରୁ ବାହାରିବାକୁ ଚାହୁଁଛନ୍ତି କି?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              ଏବେ ବାହାରିଗଲେ ଆପଣ ଦେଇଥିବା ଉତ୍ତରଗୁଡ଼ିକ ସଂରକ୍ଷିତ ହେବ ନାହିଁ।
            </p>
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold cursor-pointer"
              >
                ପରୀକ୍ଷା ଜାରି ରଖନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  onExit();
                }}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold cursor-pointer"
              >
                ହଁ, ବାହାରି ଯାଆନ୍ତୁ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

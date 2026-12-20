import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  GraduationCap,
  MinusCircle,
  Printer,
  RotateCcw,
  School,
  User,
  Hash,
  XCircle,
  Calendar,
} from 'lucide-react';
import type { Chapter, SavedAttempt } from '../types';
import {
  OPTION_LABELS_ODIA,
  buildReportKeySummary,
  formatDateTime,
  formatDuration,
  getGradeInfo,
} from '../utils/quizLogic';

interface ReportCardViewProps {
  attempt: SavedAttempt;
  chapter: Chapter;
  onRetake: (chapter: Chapter) => void;
  onBackHome: () => void;
  onOpenScores: () => void;
}

type KeyFilter = 'all' | 'correct' | 'wrong' | 'unanswered';

const CONFETTI_COLORS = [
  'bg-amber-400',
  'bg-emerald-400',
  'bg-sky-400',
  'bg-rose-400',
  'bg-violet-400',
  'bg-teal-400',
];

export function ReportCardView({
  attempt,
  chapter,
  onRetake,
  onBackHome,
  onOpenScores,
}: ReportCardViewProps) {
  const [filter, setFilter] = useState<KeyFilter>('all');

  const gradeInfo = getGradeInfo(attempt.percentage);
  const summary = useMemo(
    () => buildReportKeySummary(chapter, attempt.answers),
    [chapter, attempt.answers]
  );

  const filteredQuestions = useMemo(() => {
    return chapter.mcqs.filter((q) => {
      const selected = attempt.answers[q.id];
      const isUnanswered = selected === undefined || selected === null;
      const isCorrect = !isUnanswered && selected === q.correctIndex;
      const isWrong = !isUnanswered && selected !== q.correctIndex;

      if (filter === 'correct') return isCorrect;
      if (filter === 'wrong') return isWrong;
      if (filter === 'unanswered') return isUnanswered;
      return true;
    });
  }, [chapter.mcqs, attempt.answers, filter]);

  const showCelebration = attempt.percentage >= 75;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - attempt.percentage / 100);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-700 cursor-pointer self-start"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ
        </button>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenScores}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap text-center"
          >
            ସଂରକ୍ଷିତ ଫଳାଫଳ
          </button>
          <button
            type="button"
            onClick={() => onRetake(chapter)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            ପୁଣି ପରୀକ୍ଷା ଦିଅନ୍ତୁ
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            ପ୍ରିଣ୍ଟ୍ / PDF
          </button>
        </div>
      </div>

      {/* Main Report Card */}
      <section className="print-card relative overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-lg">
        {/* Subtle Confetti for high scorers */}
        {showCelebration && (
          <div aria-hidden="true" className="no-print pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className={`animate-confetti absolute top-0 h-2.5 w-2.5 rounded-sm ${CONFETTI_COLORS[i % CONFETTI_COLORS.length]}`}
                style={{
                  left: `${(i * 5.7) % 98}%`,
                  animationDelay: `${(i % 6) * 0.14}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Header Banner */}
        <div className="bg-gradient-to-r from-indigo-700 via-blue-700 to-teal-600 text-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-amber-200 tracking-wide">
                ଦଶମ ଶ୍ରେଣୀ ଭୂଗୋଳ — ପ୍ରଦର୍ଶନ ରିପୋର୍ଟ କାର୍ଡ (Report Card)
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                {chapter.numberLabel}: {chapter.titleOdia}
              </h1>
              <p className="text-sm text-blue-100 mt-1">
                Creator &amp; Teacher: <strong className="text-white">Roshan Barik</strong>
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/15 border border-white/25 self-start sm:self-center">
              <Award className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span className="font-display font-extrabold text-xl tabular-nums">
                ଗ୍ରେଡ୍ {attempt.grade}
              </span>
            </div>
          </div>
        </div>

        {/* Score Ring + Student Details */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Score Circle */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
            <div className="relative h-36 w-36">
              <svg className="h-36 w-36 -rotate-90" viewBox="0 0 132 132" aria-hidden="true">
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="12"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke={
                    attempt.percentage >= 70
                      ? '#059669'
                      : attempt.percentage >= 40
                        ? '#4f46e5'
                        : '#e11d48'
                  }
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                  {attempt.percentage}%
                </span>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {attempt.correctCount}/{attempt.totalQuestions}
                </span>
              </div>
            </div>
            <p className="font-display font-bold text-slate-900 text-lg mt-2">
              {attempt.gradeLabelOdia}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xs leading-relaxed">
              {gradeInfo.encouragementOdia}
            </p>
          </div>

          {/* Details + Breakdown */}
          <div className="lg:col-span-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
                <User className="h-4 w-4 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ</p>
                  <p className="font-bold text-slate-900 truncate">{attempt.student.name}</p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
                <School className="h-4 w-4 text-teal-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">ବିଦ୍ୟାଳୟର ନାମ</p>
                  <p className="font-bold text-slate-900 truncate">
                    {attempt.student.schoolName}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
                <Hash className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">ରୋଲ୍ ନମ୍ବର</p>
                  <p className="font-bold text-slate-900 tabular-nums">
                    {attempt.student.rollNo}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5">
                <Calendar className="h-4 w-4 text-violet-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">ତାରିଖ ଓ ସମୟ</p>
                  <p className="font-bold text-slate-900 text-xs sm:text-sm tabular-nums">
                    {formatDateTime(attempt.submittedAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Breakdown Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 mx-auto" aria-hidden="true" />
                <p className="font-display text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                  {attempt.correctCount}
                </p>
                <p className="text-xs font-semibold text-emerald-800">ଠିକ୍ ଉତ୍ତର</p>
              </div>
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-center">
                <XCircle className="h-4 w-4 text-rose-600 mx-auto" aria-hidden="true" />
                <p className="font-display text-2xl font-extrabold text-rose-700 mt-1 tabular-nums">
                  {attempt.wrongCount}
                </p>
                <p className="text-xs font-semibold text-rose-800">ଭୁଲ ଉତ୍ତର</p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-center">
                <MinusCircle className="h-4 w-4 text-amber-600 mx-auto" aria-hidden="true" />
                <p className="font-display text-2xl font-extrabold text-amber-800 mt-1 tabular-nums">
                  {attempt.unansweredCount}
                </p>
                <p className="text-xs font-semibold text-amber-800">ଛାଡ଼ିଥିବା</p>
              </div>
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-center">
                <Clock className="h-4 w-4 text-indigo-600 mx-auto" aria-hidden="true" />
                <p className="font-display text-2xl font-extrabold text-indigo-700 mt-1 tabular-nums">
                  {formatDuration(attempt.durationSeconds)}
                </p>
                <p className="text-xs font-semibold text-indigo-800">ମୋଟ ସମୟ</p>
              </div>
            </div>

            {/* Teacher Signature */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>
                  ଶିକ୍ଷକ: <strong className="text-slate-900">Roshan Barik</strong> (Creator &amp; Teacher)
                </span>
              </div>
              <span className="font-semibold text-slate-500">
                ସ୍ୱାକ୍ଷର / Signature
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Full Right-Answer Key */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              ସମ୍ପୂର୍ଣ୍ଣ ସଠିକ୍ ଉତ୍ତର କୀ (Full Right-Answer Key)
            </h2>
            <p className="text-sm text-slate-600">
              ପ୍ରତିଟି ପ୍ରଶ୍ନରେ ଆପଣଙ୍କ ଉତ୍ତର ଏବଂ ସଠିକ୍ ଉତ୍ତରର ତୁଳନା ଦେଖନ୍ତୁ।
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-fit">
            {(
              [
                { id: 'all', label: `ସବୁ (${summary.all})` },
                { id: 'correct', label: `ଠିକ୍ (${summary.correct})` },
                { id: 'wrong', label: `ଭୁଲ (${summary.wrong})` },
                { id: 'unanswered', label: `ଛାଡ଼ିଥିବା (${summary.unanswered})` },
              ] as Array<{ id: KeyFilter; label: string }>
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                  filter === btn.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 text-center text-slate-600 text-sm">
            ଏହି ବିଭାଗରେ କୌଣସି ପ୍ରଶ୍ନ ନାହିଁ।
          </div>
        ) : (
          <div className="space-y-3">
            {filteredQuestions.map((q) => {
              const selected = attempt.answers[q.id];
              const isUnanswered = selected === undefined || selected === null;
              const isCorrect = !isUnanswered && selected === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="print-break-avoid rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-semibold text-slate-900 text-sm sm:text-base leading-relaxed flex-1 min-w-[200px]">
                      <span className="text-indigo-700 font-bold mr-2 tabular-nums">
                        {q.id}.
                      </span>
                      {q.question}
                    </p>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shrink-0">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ଠିକ୍ (Right)
                      </span>
                    ) : isUnanswered ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold shrink-0">
                        <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        ଛାଡ଼ିଛନ୍ତି (Skipped)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold shrink-0">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        ଭୁଲ (Wrong)
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    <div
                      className={`rounded-xl p-3 border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : isUnanswered
                            ? 'bg-amber-50 border-amber-200 text-amber-900'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      <p className="text-[11px] font-semibold opacity-80">
                        ଆପଣଙ୍କ ଉତ୍ତର (Your Answer)
                      </p>
                      <p className="font-bold mt-0.5">
                        {isUnanswered
                          ? 'ଉତ୍ତର ଦିଆଯାଇ ନାହିଁ'
                          : `(${OPTION_LABELS_ODIA[selected]}) ${q.options[selected]}`}
                      </p>
                    </div>
                    <div className="rounded-xl p-3 border bg-emerald-50 border-emerald-200 text-emerald-900">
                      <p className="text-[11px] font-semibold text-emerald-800">
                        ସଠିକ୍ ଉତ୍ତର (Right Answer)
                      </p>
                      <p className="font-bold mt-0.5">
                        ({OPTION_LABELS_ODIA[q.correctIndex]}) {q.options[q.correctIndex]}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

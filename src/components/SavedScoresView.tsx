import { useMemo, useState } from 'react';
import {
  Award,
  Eye,
  Play,
  Search,
  Trash2,
  Trophy,
} from 'lucide-react';
import type { Chapter, SavedAttempt } from '../types';
import { filterAttempts, formatDateTime, formatDuration } from '../utils/quizLogic';

interface SavedScoresViewProps {
  attempts: SavedAttempt[];
  chapters: Chapter[];
  onViewAttempt: (attempt: SavedAttempt) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onClearAll: () => void;
  onStartFirstTest: () => void;
}

export function SavedScoresView({
  attempts,
  chapters,
  onViewAttempt,
  onDeleteAttempt,
  onClearAll,
  onStartFirstTest,
}: SavedScoresViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState('all');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const filtered = useMemo(
    () => filterAttempts(attempts, searchQuery, chapterFilter),
    [attempts, searchQuery, chapterFilter]
  );

  const avgScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    const total = attempts.reduce((sum, a) => sum + a.percentage, 0);
    return Math.round(total / attempts.length);
  }, [attempts]);

  const bestScore = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.max(...attempts.map((a) => a.percentage));
  }, [attempts]);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-900 to-teal-800 text-white p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              ସଂରକ୍ଷିତ ଫଳାଫଳ ଇତିହାସ (Saved Scores)
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
              ମୋର ସମସ୍ତ ପରୀକ୍ଷା ଫଳାଫଳ
            </h1>
            <p className="text-sm text-indigo-100 mt-1.5">
              ଯେକୌଣସି ସମୟରେ ପୂର୍ବ ରିପୋର୍ଟ କାର୍ଡ ଏବଂ ସଠିକ୍ ଉତ୍ତର କୀ ପୁଣି ଖୋଲି ଦେଖନ୍ତୁ।
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/10 border border-white/20 px-4 py-3">
              <p className="font-display text-2xl font-extrabold tabular-nums">
                {attempts.length}
              </p>
              <p className="text-[11px] text-indigo-100">ମୋଟ ପରୀକ୍ଷା</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 px-4 py-3">
              <p className="font-display text-2xl font-extrabold tabular-nums text-amber-300">
                {bestScore}%
              </p>
              <p className="text-[11px] text-indigo-100">ସର୍ବୋତ୍ତମ</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 px-4 py-3">
              <p className="font-display text-2xl font-extrabold tabular-nums text-emerald-300">
                {avgScore}%
              </p>
              <p className="text-[11px] text-indigo-100">ହାରାହାରି</p>
            </div>
          </div>
        </div>
      </section>

      {attempts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-dashed border-slate-300 p-10 sm:p-14 text-center space-y-4">
          <span className="h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Award className="h-7 w-7" aria-hidden="true" />
          </span>
          <h2 className="font-display font-bold text-xl text-slate-900">
            ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଫଳାଫଳ ସଂରକ୍ଷିତ ନାହିଁ
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            ଯେକୌଣସି ଅଧ୍ୟାୟର ୫୦ MCQ ପରୀକ୍ଷା ଦିଅନ୍ତୁ। ଦାଖଲ କରିବା ପରେ ଆପଣଙ୍କ ରିପୋର୍ଟ କାର୍ଡ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଏଠାରେ ସଂରକ୍ଷିତ ହୋଇଯିବ।
          </p>
          <button
            type="button"
            onClick={onStartFirstTest}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm cursor-pointer"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            ପ୍ରଥମ ପରୀକ୍ଷା ଦିଅନ୍ତୁ
          </button>
        </div>
      ) : (
        <>
          {/* Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search
                  className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ନାମ, ରୋଲ୍ ନମ୍ବର ବା ଅଧ୍ୟାୟ ଖୋଜନ୍ତୁ..."
                  aria-label="Search saved scores"
                  className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <select
                value={chapterFilter}
                onChange={(e) => setChapterFilter(e.target.value)}
                aria-label="Filter saved scores by chapter"
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="all">ସମସ୍ତ ଅଧ୍ୟାୟ (All)</option>
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.numberLabel} — {ch.titleOdia}
                  </option>
                ))}
              </select>
            </div>

            {!confirmClearAll ? (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                ସବୁ ହଟାନ୍ତୁ
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-rose-700">
                  ନିଶ୍ଚିତ କି?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClearAll(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                >
                  ହଁ, ହଟାନ୍ତୁ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  ନା
                </button>
              </div>
            )}
          </div>

          {/* Saved Attempt Cards */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
              ଖୋଜାଯାଇଥିବା ତଥ୍ୟ ସହ କୌଣସି ଫଳାଫଳ ମିଳିଲା ନାହିଁ।
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((attempt) => (
                <article
                  key={attempt.id}
                  className="rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 shadow-sm p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-indigo-700">
                        {attempt.chapterNumberLabel} · {attempt.chapterTitleOdia}
                      </p>
                      <h2 className="font-display font-bold text-slate-900 text-lg mt-0.5 truncate">
                        {attempt.student.name}
                      </h2>
                      <p className="text-xs text-slate-600 truncate">
                        {attempt.student.schoolName} · ରୋଲ୍: {attempt.student.rollNo}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className={`font-display text-2xl font-extrabold tabular-nums ${
                          attempt.percentage >= 70
                            ? 'text-emerald-700'
                            : attempt.percentage >= 40
                              ? 'text-indigo-700'
                              : 'text-rose-700'
                        }`}
                      >
                        {attempt.percentage}%
                      </p>
                      <p className="text-xs font-semibold text-slate-600">
                        ଗ୍ରେଡ୍ {attempt.grade}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums border-t border-slate-100 pt-3">
                    <span>
                      ଠିକ୍: <strong className="text-emerald-700">{attempt.correctCount}</strong>/
                      {attempt.totalQuestions} · ସମୟ: {formatDuration(attempt.durationSeconds)}
                    </span>
                    <span>{formatDateTime(attempt.submittedAt)}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onViewAttempt(attempt)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      ରିପୋର୍ଟ କାର୍ଡ ଦେଖନ୍ତୁ
                    </button>

                    {pendingDeleteId === attempt.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteAttempt(attempt.id);
                            setPendingDeleteId(null);
                          }}
                          className="px-2.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                        >
                          ହଟାନ୍ତୁ
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="px-2.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          ନା
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(attempt.id)}
                        aria-label={`Delete attempt for ${attempt.student.name}`}
                        className="h-9 w-9 rounded-xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-600 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

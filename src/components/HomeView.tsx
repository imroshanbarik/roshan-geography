import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  FileText,
  GitCompareArrows,
  GraduationCap,
  Play,
  Search,
  Trophy,
} from 'lucide-react';
import type { Chapter, ChapterTab, SavedAttempt, StudyHubMode } from '../types';
import {
  TOTAL_DIFFERENCES,
  TOTAL_LONG_QUESTIONS,
  TOTAL_MCQS,
  TOTAL_SHORT_QUESTIONS,
} from '../data/index';
import { ACCENT_STYLES } from '../utils/accentStyles';
import { getBestScoreForChapter } from '../utils/quizLogic';
import { ChapterIcon } from './ChapterIcon';

interface HomeViewProps {
  chapters: Chapter[];
  savedAttempts: SavedAttempt[];
  onOpenChapter: (chapter: Chapter, initialTab: ChapterTab) => void;
  onStartTest: (chapter: Chapter) => void;
  onOpenStudyHub: (mode: StudyHubMode) => void;
  onOpenScores: () => void;
}

export function HomeView({
  chapters,
  savedAttempts,
  onOpenChapter,
  onStartTest,
  onOpenStudyHub,
  onOpenScores,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter(
      (ch) =>
        ch.titleOdia.toLowerCase().includes(q) ||
        ch.titleEnglish.toLowerCase().includes(q) ||
        ch.numberLabel.toLowerCase().includes(q) ||
        ch.summaryOdia.toLowerCase().includes(q)
    );
  }, [chapters, searchQuery]);

  const completedChapterCount = useMemo(() => {
    const ids = new Set(savedAttempts.map((a) => a.chapterId));
    return ids.size;
  }, [savedAttempts]);

  return (
    <div className="space-y-7 animate-fade-up">
      {/* Vibrant Student-Friendly Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-blue-700 to-teal-600 text-white shadow-xl">
        {/* Subtle decorative shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl"
        />

        <div className="relative px-5 py-7 sm:px-9 sm:py-8 lg:px-10 lg:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 tracking-wide">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              Creator &amp; Teacher: Roshan Barik
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.2] tracking-tight text-balance">
              ଦଶମ ଶ୍ରେଣୀ ଭୂଗୋଳ ସମ୍ପୂର୍ଣ୍ଣ ପରୀକ୍ଷା ପୋର୍ଟାଲ୍
            </h1>
            <p className="text-sm sm:text-base text-blue-50 leading-relaxed max-w-2xl">
              ଓଡ଼ିଶା ବୋର୍ଡର ପ୍ରତିଟି ଅଧ୍ୟାୟ ପାଇଁ ୫୦+ ଟି MCQ ପରୀକ୍ଷା, ୨ ମାର୍କ ଓ ୪ ମାର୍କ ବିଶିଷ୍ଟ ପ୍ରଶ୍ନୋତ୍ତର ଏବଂ ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ — ତୁରନ୍ତ ପ୍ରିଣ୍ଟେବଲ୍ ରିପୋର୍ଟ କାର୍ଡ ଓ ସମ୍ପୂର୍ଣ୍ଣ ଉତ୍ତର କୀ ସହିତ।
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onStartTest(chapters[0])}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm sm:text-base shadow-md transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                ପ୍ରଥମ ପରୀକ୍ଷା ଆରମ୍ଭ କରନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={() => onOpenStudyHub('long')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm sm:text-base border border-white/25 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                ୪ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର
              </button>
              {savedAttempts.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenScores}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400/20 hover:bg-emerald-400/30 text-white font-semibold text-sm sm:text-base border border-emerald-200/40 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <Trophy className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  ମୋ ଫଳାଫଳ ({savedAttempts.length})
                </button>
              )}
            </div>
          </div>

          {/* Highlight Metrics Panel */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-3">
              <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                {chapters.length}
              </p>
              <p className="text-xs sm:text-sm text-blue-50 mt-0.5">ସମ୍ପୂର୍ଣ୍ଣ ଅଧ୍ୟାୟ</p>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-3">
              <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                {TOTAL_MCQS}
              </p>
              <p className="text-xs sm:text-sm text-blue-50 mt-0.5">MCQ ପ୍ରଶ୍ନ ବ୍ୟାଙ୍କ</p>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-3">
              <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                {TOTAL_SHORT_QUESTIONS}
              </p>
              <p className="text-xs sm:text-sm text-blue-50 mt-0.5">୨ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର</p>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-3">
              <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                {TOTAL_LONG_QUESTIONS}
              </p>
              <p className="text-xs sm:text-sm text-blue-50 mt-0.5">୪ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର</p>
            </div>
            <div className="col-span-2 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2.5 flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-blue-50 font-medium">
                ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ ତୁଳନା ଟେବୁଲ୍
              </span>
              <span className="font-display text-xl sm:text-2xl font-extrabold tabular-nums">
                {TOTAL_DIFFERENCES}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Progress Strip (no static pills) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            ସବୁ ଅଧ୍ୟାୟ ବାଛନ୍ତୁ
          </h2>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {chapters.length} ଅଧ୍ୟାୟ · ପ୍ରତି ଅଧ୍ୟାୟରେ ୫୦ MCQ ·{' '}
            {completedChapterCount > 0
              ? `${completedChapterCount}/${chapters.length} ପରୀକ୍ଷା ସମ୍ପୂର୍ଣ୍ଣ`
              : 'ତଳେ ଯେକୌଣସି ଅଧ୍ୟାୟ ଆରମ୍ଭ କରନ୍ତୁ'}
          </p>
        </div>
        <div className="relative w-full sm:w-80">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ଅଧ୍ୟାୟ ଖୋଜନ୍ତୁ... (Search)"
            aria-label="Search chapters"
            className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* 12 Colorful Chapter Cards */}
      {filteredChapters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-700 font-semibold text-base">
            କୌଣସି ଅଧ୍ୟାୟ ମିଳିଲା ନାହିଁ (No chapters match your search)
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
          >
            ସବୁ ଅଧ୍ୟାୟ ଦେଖନ୍ତୁ
          </button>
        </div>
      ) : (
        <section
          aria-label="Geography chapters"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {filteredChapters.map((chapter) => {
            const accent = ACCENT_STYLES[chapter.accent];
            const best = getBestScoreForChapter(savedAttempts, chapter.id);

            return (
              <article
                key={chapter.id}
                className={`group flex flex-col justify-between rounded-2xl bg-white border ${accent.border} ${accent.hoverBorder} shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden`}
              >
                <div>
                  {/* Soft Colored Header Band */}
                  <div className={`${accent.softBg} px-5 pt-5 pb-4 border-b ${accent.lightBorder}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`h-11 w-11 rounded-xl ${accent.iconBg} flex items-center justify-center shadow-sm shrink-0`}
                        >
                          <ChapterIcon name={chapter.iconName} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className={`text-xs font-bold ${accent.text}`}>
                            {chapter.numberLabel} · {chapter.unitLabel}
                          </p>
                          <h3 className="font-display font-bold text-slate-900 text-lg leading-snug mt-0.5">
                            {chapter.titleOdia}
                          </h3>
                          <p className="text-xs text-slate-500 truncate">
                            {chapter.titleEnglish}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description & Quiet Stats */}
                  <div className="px-5 py-4 space-y-3">
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {chapter.summaryOdia}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-medium tabular-nums">
                      <span>
                        {chapter.mcqs.length} MCQ · {chapter.shortQuestions.length} ୨-ମାର୍କ ·{' '}
                        {chapter.longQuestions.length} ୪-ମାର୍କ · {chapter.differences.length} ପାର୍ଥକ୍ୟ
                      </span>
                      {best && (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          ସର୍ବୋତ୍ତମ: {best.percentage}% ({best.grade})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-5 pb-5 pt-1 space-y-2">
                  <button
                    type="button"
                    onClick={() => onStartTest(chapter)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors duration-150 cursor-pointer ${accent.button}`}
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    MCQ ପରୀକ୍ଷା ଦିଅନ୍ତୁ ({chapter.mcqs.length})
                  </button>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapter, 'short')}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      ୨ ମାର୍କ
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapter, 'long')}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      ୪ ମାର୍କ
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapter, 'difference')}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <GitCompareArrows className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      ପାର୍ଥକ୍ୟ
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

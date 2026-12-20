import { useState } from 'react';
import { BookOpen, FileText, GitCompareArrows, Play } from 'lucide-react';
import type { Chapter, StudyHubMode } from '../types';
import { ACCENT_STYLES } from '../utils/accentStyles';
import { ChapterIcon } from './ChapterIcon';

interface StudyHubViewProps {
  chapters: Chapter[];
  mode: StudyHubMode;
  onModeChange: (mode: StudyHubMode) => void;
  onStartTest: (chapter: Chapter) => void;
}

const MODE_COPY: Record<StudyHubMode, { title: string; subtitle: string }> = {
  short: {
    title: 'ସବୁ ଅଧ୍ୟାୟର ୨ ମାର୍କ ବିଶିଷ୍ଟ ପ୍ରଶ୍ନୋତ୍ତର',
    subtitle:
      'ବୋର୍ଡ ପରୀକ୍ଷା ପାଇଁ ପ୍ରତିଟି ଅଧ୍ୟାୟର ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ୨ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର ଗୋଟିଏ ସ୍ଥାନରେ ପଢ଼ନ୍ତୁ।',
  },
  long: {
    title: 'ସବୁ ଅଧ୍ୟାୟର ୪ ମାର୍କ ବିଶିଷ୍ଟ ପ୍ରଶ୍ନୋତ୍ତର',
    subtitle:
      'ପ୍ରତିଟି ଅଧ୍ୟାୟର ସବୁଠାରୁ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଦୀର୍ଘ ଉତ୍ତରମୂଳକ (୪ ମାର୍କ) ପ୍ରଶ୍ନୋତ୍ତର ପଏଣ୍ଟ ଅନୁଯାୟୀ ସହଜରେ ପଢ଼ନ୍ତୁ।',
  },
  difference: {
    title: 'ସବୁ ଅଧ୍ୟାୟର ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ',
    subtitle:
      'ପ୍ରତିଟି ଅଧ୍ୟାୟର ପ୍ରମୁଖ ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ ପ୍ରଶ୍ନୋତ୍ତର ସହଜ ଟେବୁଲ୍ ରୂପରେ ଅଭ୍ୟାସ କରନ୍ତୁ।',
  },
};

export function StudyHubView({
  chapters,
  mode,
  onModeChange,
  onStartTest,
}: StudyHubViewProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');

  const visibleChapters =
    selectedChapterId === 'all'
      ? chapters
      : chapters.filter((ch) => ch.id === selectedChapterId);

  const headerCopy = MODE_COPY[mode];

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-3xl bg-gradient-to-r from-indigo-700 via-violet-700 to-teal-600 text-white p-6 sm:p-8 shadow-lg">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
          {headerCopy.title}
        </h1>
        <p className="text-sm sm:text-base text-indigo-100 mt-2 max-w-2xl leading-relaxed">
          {headerCopy.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onModeChange('short')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'short'
                ? 'bg-white text-indigo-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            ୨ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର
          </button>
          <button
            type="button"
            onClick={() => onModeChange('long')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'long'
                ? 'bg-white text-indigo-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            ୪ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର
          </button>
          <button
            type="button"
            onClick={() => onModeChange('difference')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'difference'
                ? 'bg-white text-indigo-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
            ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ
          </button>
        </div>
      </div>

      {/* Chapter Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <label
          htmlFor="study-chapter-filter"
          className="text-sm font-semibold text-slate-800"
        >
          ଅଧ୍ୟାୟ ଅନୁସାରେ ଦେଖନ୍ତୁ (Filter by Chapter)
        </label>
        <select
          id="study-chapter-filter"
          value={selectedChapterId}
          onChange={(e) => setSelectedChapterId(e.target.value)}
          className="w-full sm:w-80 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        >
          <option value="all">ସମସ୍ତ ୧୨ଟି ଅଧ୍ୟାୟ (All Chapters)</option>
          {chapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.numberLabel} — {ch.titleOdia}
            </option>
          ))}
        </select>
      </div>

      {/* Content Sections */}
      <div className="space-y-8">
        {visibleChapters.map((chapter) => {
          const accent = ACCENT_STYLES[chapter.accent];
          return (
            <section
              key={chapter.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
            >
              <div
                className={`${accent.softBg} border-b ${accent.lightBorder} px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-10 w-10 rounded-xl ${accent.iconBg} flex items-center justify-center shrink-0`}
                  >
                    <ChapterIcon name={chapter.iconName} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className={`text-xs font-bold ${accent.text}`}>
                      {chapter.numberLabel} · {chapter.titleEnglish}
                    </p>
                    <h2 className="font-display font-bold text-slate-900 text-xl">
                      {chapter.titleOdia}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onStartTest(chapter)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap self-start sm:self-auto ${accent.button}`}
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  MCQ ପରୀକ୍ଷା ({chapter.mcqs.length})
                </button>
              </div>

              {mode === 'short' && (
                <div className="divide-y divide-slate-200/80">
                  {chapter.shortQuestions.map((sq, idx) => (
                    <div key={sq.id} className="p-5 space-y-2">
                      <p className="font-semibold text-slate-900 text-base leading-relaxed">
                        <span className={`${accent.text} font-bold mr-2 tabular-nums`}>
                          ପ୍ର {idx + 1}.
                        </span>
                        {sq.question}
                      </p>
                      <ul className="pl-6 space-y-1.5 text-sm sm:text-base text-slate-700 leading-relaxed list-disc marker:text-indigo-500">
                        {sq.answer.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {mode === 'long' && (
                <div className="divide-y divide-slate-200/80">
                  {chapter.longQuestions.map((lq, idx) => (
                    <div key={lq.id} className="p-5 space-y-3">
                      <p className="font-semibold text-slate-900 text-base leading-relaxed">
                        <span className={`${accent.text} font-bold mr-2 tabular-nums`}>
                          ପ୍ର {idx + 1}.
                        </span>
                        {lq.question}
                      </p>
                      <ol className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                        {lq.answer.map((line, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              className={`h-5 w-5 rounded ${accent.softBg} border ${accent.lightBorder} ${accent.text} text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums`}
                            >
                              {i + 1}
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              )}

              {mode === 'difference' && (
                <div className="p-5 space-y-5">
                  {chapter.differences.map((diff, idx) => (
                    <div
                      key={diff.id}
                      className="rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 font-display font-bold text-slate-900 text-base">
                        <span className={`${accent.text} mr-2 tabular-nums`}>
                          {idx + 1}.
                        </span>
                        {diff.title}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50/70 border-b border-slate-200 text-sm">
                              <th className="w-1/2 px-4 py-2.5 font-bold text-indigo-800 border-r border-slate-200">
                                {diff.leftHeading}
                              </th>
                              <th className="w-1/2 px-4 py-2.5 font-bold text-teal-800">
                                {diff.rightHeading}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {diff.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b last:border-b-0 border-slate-200/80 align-top"
                              >
                                <td className="px-4 py-3 text-sm sm:text-base text-slate-800 leading-relaxed border-r border-slate-200/80">
                                  {row.left}
                                </td>
                                <td className="px-4 py-3 text-sm sm:text-base text-slate-800 leading-relaxed">
                                  {row.right}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

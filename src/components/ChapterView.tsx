import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  GitCompareArrows,
  Play,
} from 'lucide-react';
import type { Chapter, ChapterTab, SavedAttempt } from '../types';
import { ACCENT_STYLES } from '../utils/accentStyles';
import { getBestScoreForChapter } from '../utils/quizLogic';
import { ChapterIcon } from './ChapterIcon';

interface ChapterViewProps {
  chapter: Chapter;
  activeTab: ChapterTab;
  savedAttempts: SavedAttempt[];
  onTabChange: (tab: ChapterTab) => void;
  onBackHome: () => void;
  onStartTest: (chapter: Chapter) => void;
  onViewAttempt: (attempt: SavedAttempt) => void;
}

export function ChapterView({
  chapter,
  activeTab,
  savedAttempts,
  onTabChange,
  onBackHome,
  onStartTest,
  onViewAttempt,
}: ChapterViewProps) {
  const accent = ACCENT_STYLES[chapter.accent];
  const chapterAttempts = savedAttempts.filter((a) => a.chapterId === chapter.id);
  const bestAttempt = getBestScoreForChapter(savedAttempts, chapter.id);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(
    () => new Set(chapter.shortQuestions.map((q) => q.id))
  );
  const [expandedLongIds, setExpandedLongIds] = useState<Set<number>>(
    () => new Set(chapter.longQuestions.map((q) => q.id))
  );

  const toggleQuestion = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleLongQuestion = (id: number) => {
    setExpandedLongIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedIds(new Set(chapter.shortQuestions.map((q) => q.id)));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const expandAllLong = () => {
    setExpandedLongIds(new Set(chapter.longQuestions.map((q) => q.id)));
  };

  const collapseAllLong = () => {
    setExpandedLongIds(new Set());
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-700 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        ସବୁ ଅଧ୍ୟାୟକୁ ଫେରନ୍ତୁ
      </button>

      {/* Chapter Banner */}
      <section
        className={`rounded-3xl bg-gradient-to-r ${accent.gradient} text-white p-6 sm:p-8 shadow-lg`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <ChapterIcon name={chapter.iconName} className="h-7 w-7" />
            </span>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white/90">
                {chapter.numberLabel} · {chapter.unitLabel} · {chapter.titleEnglish}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1 leading-tight">
                {chapter.titleOdia}
              </h1>
              <p className="text-sm sm:text-base text-white/90 mt-2 max-w-2xl leading-relaxed">
                {chapter.summaryOdia}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartTest(chapter)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-amber-50 font-bold text-sm sm:text-base shadow-md transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            <Play className="h-4 w-4 fill-current text-indigo-600" aria-hidden="true" />
            MCQ ପରୀକ୍ଷା ଆରମ୍ଭ ({chapter.mcqs.length})
          </button>
        </div>
      </section>

      {/* Segmented Tabs */}
      <div
        role="tablist"
        aria-label="Chapter study sections"
        className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm w-fit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'mcq'}
          onClick={() => onTabChange('mcq')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'mcq'
              ? `${accent.button} shadow-sm`
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          MCQ ପରୀକ୍ଷା ({chapter.mcqs.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'short'}
          onClick={() => onTabChange('short')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'short'
              ? `${accent.button} shadow-sm`
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          ୨ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର ({chapter.shortQuestions.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'long'}
          onClick={() => onTabChange('long')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'long'
              ? `${accent.button} shadow-sm`
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          ୪ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର ({chapter.longQuestions.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'difference'}
          onClick={() => onTabChange('difference')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'difference'
              ? `${accent.button} shadow-sm`
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
          ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ ({chapter.differences.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'mcq' && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {chapter.titleOdia} — ପୂର୍ଣ୍ଣ MCQ ପରୀକ୍ଷା
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                ଏହି ପରୀକ୍ଷାରେ ମୋଟ {chapter.mcqs.length} ଟି ବହୁବିକଳ୍ପୀୟ ପ୍ରଶ୍ନ (୪ଟି ବିକଳ୍ପ ସହିତ) ଅଛି। ପରୀକ୍ଷା ଶେଷରେ ଆପଣଙ୍କୁ ତୁରନ୍ତ ରିପୋର୍ଟ କାର୍ଡ, ସଠିକ୍ ଉତ୍ତର କୀ ଏବଂ ପ୍ରିଣ୍ଟ୍ କରିବାର ସୁବିଧା ମିଳିବ।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className={`rounded-xl ${accent.softBg} border ${accent.lightBorder} p-4`}>
                <p className="text-slate-600 text-xs font-medium">ମୋଟ ପ୍ରଶ୍ନ</p>
                <p className={`font-display text-2xl font-extrabold mt-0.5 tabular-nums ${accent.text}`}>
                  {chapter.mcqs.length}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <p className="text-slate-600 text-xs font-medium">ସଠିକ୍ ଉତ୍ତର ପାଇଁ ମାର୍କ</p>
                <p className="font-display text-2xl font-extrabold mt-0.5 text-emerald-700 tabular-nums">
                  +1
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-100 p-4">
                <p className="text-slate-600 text-xs font-medium">ନେଗେଟିଭ୍ ମାର୍କିଂ</p>
                <p className="font-display text-2xl font-extrabold mt-0.5 text-amber-800">
                  ନାହିଁ
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">ପରୀକ୍ଷା ନିୟମାବଳୀ :</p>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                  ଆରମ୍ଭ କରିବା ପୂର୍ବରୁ ନିଜର ନାମ, ବିଦ୍ୟାଳୟର ନାମ ଏବଂ ରୋଲ୍ ନମ୍ବର ଦେବା ବାଧ୍ୟତାମୂଳକ।
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                  ଯେକୌଣସି ପ୍ରଶ୍ନକୁ ପ୍ୟାଲେଟରୁ ସିଧାସଳଖ ଯାଇ ଉତ୍ତର ବଦଳାଇ ପାରିବେ ବା ଖାଲି ଛାଡ଼ିପାରିବେ।
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                  ଆପଣଙ୍କ ଫଳାଫଳ ଏହି ଡିଭାଇସରେ ସଂରକ୍ଷିତ ରହିବ, ଯାହାକୁ ଯେକୌଣସି ସମୟରେ ଦେଖିପାରିବେ।
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onStartTest(chapter)}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-base shadow-sm transition-colors cursor-pointer ${accent.button}`}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              ଏବେ MCQ ପରୀକ୍ଷା ଆରମ୍ଭ କରନ୍ତୁ
            </button>
          </div>

          <aside className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
              ଏହି ଅଧ୍ୟାୟରେ ଆପଣଙ୍କ ସ୍କୋର
            </h3>

            {bestAttempt ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                  <p className="text-xs font-semibold text-emerald-800">ସର୍ବୋତ୍ତମ ଫଳାଫଳ</p>
                  <p className="font-display text-3xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                    {bestAttempt.percentage}%
                  </p>
                  <p className="text-xs text-emerald-800 mt-1">
                    {bestAttempt.correctCount}/{bestAttempt.totalQuestions} ଠିକ୍ · ଗ୍ରେଡ୍{' '}
                    {bestAttempt.grade} ({bestAttempt.gradeLabelOdia})
                  </p>
                </div>
                <div className="space-y-2">
                  {chapterAttempts.slice(0, 4).map((attempt) => (
                    <button
                      key={attempt.id}
                      type="button"
                      onClick={() => onViewAttempt(attempt)}
                      className="w-full text-left rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 p-3 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 truncate">
                          {attempt.student.name}
                        </span>
                        <span className="text-sm font-bold text-indigo-700 tabular-nums shrink-0">
                          {attempt.percentage}%
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        ରୋଲ୍: {attempt.student.rollNo} · {attempt.correctCount}/
                        {attempt.totalQuestions} ଠିକ୍
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 border border-dashed border-slate-300 p-5 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700">
                  ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପରୀକ୍ଷା ଦିଆଯାଇ ନାହିଁ।
                </p>
                <p className="text-xs text-slate-500">
                  ପ୍ରଥମ ଥର ପରୀକ୍ଷା ଦେଇ ଆପଣଙ୍କ ରିପୋର୍ଟ କାର୍ଡ ଏଠାରେ ଦେଖନ୍ତୁ।
                </p>
              </div>
            )}
          </aside>
        </section>
      )}

      {activeTab === 'short' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              ୨ ମାର୍କ ବିଶିଷ୍ଟ ପ୍ରଶ୍ନୋତ୍ତର ({chapter.shortQuestions.length})
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ସବୁ ଖୋଲନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ସବୁ ବନ୍ଦ କରନ୍ତୁ
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {chapter.shortQuestions.map((item, idx) => {
              const isOpen = expandedIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`h-7 w-7 rounded-lg ${accent.iconBg} text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-slate-900 text-base leading-relaxed">
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className={`px-5 pb-5 pt-2 ${accent.softBg} border-t ${accent.lightBorder}`}>
                      <p className={`text-xs font-bold ${accent.text} mb-2`}>ଉତ୍ତର :</p>
                      <ul className="space-y-2 text-sm sm:text-base text-slate-800 leading-relaxed">
                        {item.answer.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span
                              className={`mt-2 h-1.5 w-1.5 rounded-full ${accent.iconBg} shrink-0`}
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'long' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                ୪ ମାର୍କ ବିଶିଷ୍ଟ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପ୍ରଶ୍ନୋତ୍ତର ({chapter.longQuestions.length})
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                ବୋର୍ଡ ପରୀକ୍ଷା ପାଇଁ ଦୀର୍ଘ ଉତ୍ତରମୂଳକ ପ୍ରଶ୍ନଗୁଡ଼ିକୁ ପଏଣ୍ଟ ଅନୁଯାୟୀ ସହଜରେ ମନେରଖନ୍ତୁ।
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAllLong}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ସବୁ ଖୋଲନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={collapseAllLong}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ସବୁ ବନ୍ଦ କରନ୍ତୁ
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {chapter.longQuestions.map((item, idx) => {
              const isOpen = expandedLongIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleLongQuestion(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`h-7 w-7 rounded-lg ${accent.iconBg} text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-slate-900 text-base leading-relaxed">
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className={`px-5 pb-5 pt-3 ${accent.softBg} border-t ${accent.lightBorder}`}>
                      <p className={`text-xs font-bold ${accent.text} mb-2.5`}>
                        ଉତ୍ତର (୪ ମାର୍କ) :
                      </p>
                      <ol className="space-y-2.5 text-sm sm:text-base text-slate-800 leading-relaxed">
                        {item.answer.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3">
                            <span
                              className={`h-6 w-6 rounded-md bg-white border ${accent.lightBorder} ${accent.text} text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums`}
                            >
                              {pIdx + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'difference' && (
        <section className="space-y-5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ ({chapter.differences.length})
          </h2>

          <div className="space-y-5">
            {chapter.differences.map((diff, idx) => (
              <div
                key={diff.id}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className={`${accent.softBg} px-5 py-3.5 border-b ${accent.lightBorder} flex items-center gap-3`}>
                  <span
                    className={`h-7 w-7 rounded-lg ${accent.iconBg} text-xs font-bold flex items-center justify-center shrink-0 tabular-nums`}
                  >
                    {idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-slate-900 text-lg">
                    {diff.title}
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="w-1/2 px-5 py-3 text-sm font-bold text-indigo-800 border-r border-slate-200">
                          {diff.leftHeading}
                        </th>
                        <th className="w-1/2 px-5 py-3 text-sm font-bold text-teal-800">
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
                          <td className="px-5 py-3.5 text-sm sm:text-base text-slate-800 leading-relaxed border-r border-slate-200/80">
                            {row.left}
                          </td>
                          <td className="px-5 py-3.5 text-sm sm:text-base text-slate-800 leading-relaxed">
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
        </section>
      )}
    </div>
  );
}

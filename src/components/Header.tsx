import { useState } from 'react';
import { Globe2, Menu, Play, X } from 'lucide-react';
import type { AppView, StudyHubMode } from '../types';

interface HeaderProps {
  currentView: AppView;
  studyHubMode: StudyHubMode;
  savedCount: number;
  onNavigateHome: () => void;
  onNavigateStudyHub: (mode: StudyHubMode) => void;
  onNavigateScores: () => void;
  onStartQuickTest: () => void;
}

export function Header({
  currentView,
  studyHubMode,
  savedCount,
  onNavigateHome,
  onNavigateStudyHub,
  onNavigateScores,
  onStartQuickTest,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeActive = currentView === 'home' || currentView === 'chapter';
  const isShortActive = currentView === 'study-hub' && studyHubMode === 'short';
  const isLongActive = currentView === 'study-hub' && studyHubMode === 'long';
  const isDiffActive = currentView === 'study-hub' && studyHubMode === 'difference';
  const isScoresActive = currentView === 'scores';

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer ${
      active
        ? 'bg-indigo-50 text-indigo-700 font-semibold'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="flex items-center gap-3 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl cursor-pointer"
        >
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-teal-500 text-white flex items-center justify-center shadow-sm shrink-0">
            <Globe2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-slate-900 text-base sm:text-lg whitespace-nowrap">
              ଦଶମ ଶ୍ରେଣୀ ଭୂଗୋଳ
            </span>
            <span className="text-[11px] font-medium text-indigo-700 whitespace-nowrap">
              Roshan Barik · Creator &amp; Teacher
            </span>
          </span>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          <button
            type="button"
            onClick={onNavigateHome}
            className={navLinkClass(isHomeActive)}
          >
            ଅଧ୍ୟାୟ
          </button>
          <button
            type="button"
            onClick={() => onNavigateStudyHub('short')}
            className={navLinkClass(isShortActive)}
          >
            ୨ ମାର୍କ
          </button>
          <button
            type="button"
            onClick={() => onNavigateStudyHub('long')}
            className={navLinkClass(isLongActive)}
          >
            ୪ ମାର୍କ
          </button>
          <button
            type="button"
            onClick={() => onNavigateStudyHub('difference')}
            className={navLinkClass(isDiffActive)}
          >
            ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ
          </button>
          <button
            type="button"
            onClick={onNavigateScores}
            className={navLinkClass(isScoresActive)}
          >
            ଫଳାଫଳ{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuickTest();
            }}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white text-sm font-semibold shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ପରୀକ୍ଷା ଦିଅନ୍ତୁ
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg animate-fade-up">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateHome();
            }}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              isHomeActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700'
            }`}
          >
            ଅଧ୍ୟାୟ (Chapters)
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateStudyHub('short');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              isShortActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700'
            }`}
          >
            ୨ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର (2-Mark Q&amp;A)
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateStudyHub('long');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              isLongActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700'
            }`}
          >
            ୪ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର (4-Mark Q&amp;A)
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateStudyHub('difference');
            }}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              isDiffActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700'
            }`}
          >
            ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ (Differences)
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateScores();
            }}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              isScoresActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700'
            }`}
          >
            ସଂରକ୍ଷିତ ଫଳାଫଳ (Saved Scores{savedCount > 0 ? `: ${savedCount}` : ''})
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuickTest();
            }}
            className="sm:hidden w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white text-sm font-semibold shadow-sm"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            ପରୀକ୍ଷା ଦିଅନ୍ତୁ (Start Test)
          </button>
        </div>
      )}
    </header>
  );
}

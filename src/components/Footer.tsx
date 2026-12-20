import { BookOpen, GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="no-print mt-16 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display font-bold text-slate-900 text-base">
              Roshan Barik
            </p>
            <p className="text-sm text-slate-600">
              Creator &amp; Teacher · ଦଶମ ଶ୍ରେଣୀ ଭୂଗୋଳ (ମାଧ୍ୟମିକ ଶିକ୍ଷା ପରିଷଦ, ଓଡ଼ିଶା)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
          <BookOpen className="h-4 w-4 text-teal-600 shrink-0" aria-hidden="true" />
          <span>୧୨ଟି ଅଧ୍ୟାୟ · ୬୦୦+ MCQ · ୨ ମାର୍କ ପ୍ରଶ୍ନୋତ୍ତର · ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ</span>
        </div>
      </div>
    </footer>
  );
}

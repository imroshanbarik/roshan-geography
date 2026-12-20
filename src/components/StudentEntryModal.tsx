import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, School, Hash, User, X } from 'lucide-react';
import type { Chapter, StudentFormErrors, StudentInfo } from '../types';
import { ACCENT_STYLES } from '../utils/accentStyles';
import {
  hasFormErrors,
  normalizeStudentInfo,
  validateStudentInfo,
} from '../utils/quizLogic';
import { ChapterIcon } from './ChapterIcon';

interface StudentEntryModalProps {
  isOpen: boolean;
  chapters: Chapter[];
  selectedChapterId: string;
  initialStudent: StudentInfo;
  allowChapterPick?: boolean;
  onClose: () => void;
  onConfirmStart: (chapter: Chapter, student: StudentInfo) => void;
}

export function StudentEntryModal({
  isOpen,
  chapters,
  selectedChapterId,
  initialStudent,
  allowChapterPick = false,
  onClose,
  onConfirmStart,
}: StudentEntryModalProps) {
  const [chapterId, setChapterId] = useState(selectedChapterId);
  const [name, setName] = useState(initialStudent.name);
  const [schoolName, setSchoolName] = useState(initialStudent.schoolName);
  const [rollNo, setRollNo] = useState(initialStudent.rollNo);
  const [errors, setErrors] = useState<StudentFormErrors>({});
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setChapterId(selectedChapterId || chapters[0].id);
      setName(initialStudent.name);
      setSchoolName(initialStudent.schoolName);
      setRollNo(initialStudent.rollNo);
      setErrors({});
      const timer = window.setTimeout(() => nameInputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, selectedChapterId, initialStudent, chapters]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const chapter = chapters.find((ch) => ch.id === chapterId) ?? chapters[0];
  const accent = ACCENT_STYLES[chapter.accent];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const rawInfo: StudentInfo = { name, schoolName, rollNo };
    const nextErrors = validateStudentInfo(rawInfo);
    setErrors(nextErrors);
    if (hasFormErrors(nextErrors)) {
      return;
    }
    onConfirmStart(chapter, normalizeStudentInfo(rawInfo));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-scale-in">
        {/* Colored Top Header */}
        <div className={`bg-gradient-to-r ${accent.gradient} p-5 text-white relative`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close student details modal"
            className="absolute top-4 right-4 h-9 w-9 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-3 pr-10">
            <span className="h-11 w-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <ChapterIcon name={chapter.iconName} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-medium text-white/90">
                {chapter.numberLabel} · {chapter.mcqs.length} MCQ ପ୍ରଶ୍ନ
              </p>
              <h2 id="student-modal-title" className="font-display font-bold text-xl leading-snug">
                {chapter.titleOdia}
              </h2>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6 space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            ପରୀକ୍ଷା ଆରମ୍ଭ କରିବା ପୂର୍ବରୁ ନିଜର ନାମ, ବିଦ୍ୟାଳୟର ନାମ ଏବଂ ରୋଲ୍ ନମ୍ବର ସଠିକ୍ ଭାବେ ପୂରଣ କରନ୍ତୁ। (Required for your Report Card)
          </p>

          {allowChapterPick && (
            <div>
              <label
                htmlFor="modal-chapter-select"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                ଅଧ୍ୟାୟ ବାଛନ୍ତୁ (Select Chapter)
              </label>
              <select
                id="modal-chapter-select"
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.numberLabel} — {ch.titleOdia} ({ch.mcqs.length} MCQs)
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="student-name-input"
              className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 mb-1.5"
            >
              <User className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ (Student Name) <span className="text-rose-600">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="student-name-input"
              name="studentName"
              type="text"
              autoComplete="name"
              placeholder="ଉଦାହରଣ: ଶୁଭମ ନାଏକ"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'error-student-name' : undefined}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
            />
            {errors.name && (
              <p
                id="error-student-name"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-school-input"
              className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 mb-1.5"
            >
              <School className="h-4 w-4 text-teal-600" aria-hidden="true" />
              ବିଦ୍ୟାଳୟର ନାମ (School Name) <span className="text-rose-600">*</span>
            </label>
            <input
              id="student-school-input"
              name="schoolName"
              type="text"
              placeholder="ଉଦାହରଣ: ଶିବତଲା ପଞ୍ଚାୟତ ଉଚ୍ଚ ବିଦ୍ୟାଳୟ"
              value={schoolName}
              onChange={(e) => {
                setSchoolName(e.target.value);
                if (errors.schoolName)
                  setErrors((prev) => ({ ...prev, schoolName: undefined }));
              }}
              aria-invalid={Boolean(errors.schoolName)}
              aria-describedby={errors.schoolName ? 'error-student-school' : undefined}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.schoolName
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
            />
            {errors.schoolName && (
              <p
                id="error-student-school"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.schoolName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-roll-input"
              className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 mb-1.5"
            >
              <Hash className="h-4 w-4 text-amber-600" aria-hidden="true" />
              ରୋଲ୍ ନମ୍ବର (Roll No.) <span className="text-rose-600">*</span>
            </label>
            <input
              id="student-roll-input"
              name="rollNo"
              type="text"
              placeholder="ଉଦାହରଣ: 10A-07"
              value={rollNo}
              onChange={(e) => {
                setRollNo(e.target.value);
                if (errors.rollNo) setErrors((prev) => ({ ...prev, rollNo: undefined }));
              }}
              aria-invalid={Boolean(errors.rollNo)}
              aria-describedby={errors.rollNo ? 'error-student-roll' : undefined}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 tabular-nums ${
                errors.rollNo
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
            />
            {errors.rollNo && (
              <p
                id="error-student-roll"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.rollNo}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              ବାତିଲ୍ (Cancel)
            </button>
            <button
              type="submit"
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer ${accent.button}`}
            >
              MCQ ପରୀକ୍ଷା ଆରମ୍ଭ କରନ୍ତୁ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

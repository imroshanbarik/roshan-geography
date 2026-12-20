import type {
  Chapter,
  SavedAttempt,
  StudentFormErrors,
  StudentInfo,
} from '../types';

export const OPTION_LABELS_ODIA = ['କ', 'ଖ', 'ଗ', 'ଘ'] as const;

export function normalizeStudentInfo(info: StudentInfo): StudentInfo {
  return {
    name: info.name.trim().replace(/\s+/g, ' '),
    schoolName: info.schoolName.trim().replace(/\s+/g, ' '),
    rollNo: info.rollNo.trim().replace(/\s+/g, ' '),
  };
}

export function validateStudentInfo(info: StudentInfo): StudentFormErrors {
  const normalized = normalizeStudentInfo(info);
  const errors: StudentFormErrors = {};

  if (!normalized.name) {
    errors.name = 'ଦୟାକରି ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ ଲେଖନ୍ତୁ। (Name is required)';
  } else if (normalized.name.length < 2) {
    errors.name = 'ନାମ ଅତିକମରେ ୨ ଅକ୍ଷରର ହେବା ଉଚିତ୍। (Min 2 characters)';
  }

  if (!normalized.schoolName) {
    errors.schoolName = 'ଦୟାକରି ବିଦ୍ୟାଳୟର ନାମ ଲେଖନ୍ତୁ। (School Name is required)';
  } else if (normalized.schoolName.length < 3) {
    errors.schoolName = 'ବିଦ୍ୟାଳୟର ନାମ ଅତିକମରେ ୩ ଅକ୍ଷରର ହେବା ଉଚିତ୍। (Min 3 characters)';
  }

  if (!normalized.rollNo) {
    errors.rollNo = 'ଦୟାକରି ରୋଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ। (Roll No. is required)';
  } else if (!/^[A-Za-z0-9\u0B00-\u0B7F\-\/ ]{1,24}$/.test(normalized.rollNo)) {
    errors.rollNo = 'ଠିକ୍ ରୋଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ (ଅକ୍ଷର, ସଂଖ୍ୟା କିମ୍ବା "-")।';
  }

  return errors;
}

export function hasFormErrors(errors: StudentFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export interface GradeInfo {
  grade: string;
  labelOdia: string;
  encouragementOdia: string;
}

export function getGradeInfo(percentage: number): GradeInfo {
  if (percentage >= 90) {
    return {
      grade: 'A1',
      labelOdia: 'ଅତି ଉତ୍କୃଷ୍ଟ',
      encouragementOdia: 'ଚମତ୍କାର ପ୍ରଦର୍ଶନ! ଆପଣ ବୋର୍ଡ ପରୀକ୍ଷା ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରସ୍ତୁତ।',
    };
  }
  if (percentage >= 80) {
    return {
      grade: 'A2',
      labelOdia: 'ଉତ୍କୃଷ୍ଟ',
      encouragementOdia: 'ବହୁତ ଭଲ ଫଳାଫଳ! ଆଉ ଟିକେ ଅଭ୍ୟାସ କଲେ A1 ପାଇପାରିବେ।',
    };
  }
  if (percentage >= 70) {
    return {
      grade: 'B1',
      labelOdia: 'ବହୁତ ଭଲ',
      encouragementOdia: 'ଭଲ ପ୍ରଦର୍ଶନ! ଭୁଲ ହୋଇଥିବା ପ୍ରଶ୍ନଗୁଡ଼ିକ ଆଉଥରେ ଦେଖିନିଅନ୍ତୁ।',
    };
  }
  if (percentage >= 60) {
    return {
      grade: 'B2',
      labelOdia: 'ଭଲ',
      encouragementOdia: 'ସନ୍ତୋଷଜନକ ପ୍ରୟାସ। ନିୟମିତ ଅଭ୍ୟାସ ଜାରି ରଖନ୍ତୁ।',
    };
  }
  if (percentage >= 50) {
    return {
      grade: 'C',
      labelOdia: 'ମଧ୍ୟମ',
      encouragementOdia: 'ଭଲ ଆରମ୍ଭ। ଉତ୍ତର କୀ ଦେଖି ଅଭ୍ୟାସ କଲେ ସ୍କୋର ବଢ଼ିବ।',
    };
  }
  if (percentage >= 33) {
    return {
      grade: 'D',
      labelOdia: 'ଉତ୍ତୀର୍ଣ୍ଣ',
      encouragementOdia: 'ଆଉ ଅଧିକ ଅଭ୍ୟାସ ଆବଶ୍ୟକ। ୨ ମାର୍କ ଓ ପାର୍ଥକ୍ୟ ଦର୍ଶାଅ ପଢ଼ନ୍ତୁ।',
    };
  }
  return {
    grade: 'E',
    labelOdia: 'ଅଧିକ ଅଭ୍ୟାସ ଆବଶ୍ୟକ',
    encouragementOdia: 'ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ! ସବୁ ସଠିକ୍ ଉତ୍ତର ପଢ଼ି ପୁଣି ପରୀକ୍ଷା ଦିଅନ୍ତୁ।',
  };
}

export function calculateTestResult(
  chapter: Chapter,
  answers: Record<number, number>,
  student: StudentInfo,
  durationSeconds: number,
  submittedAt: string = new Date().toISOString()
): SavedAttempt {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  const cleanAnswers: Record<number, number> = {};

  for (const q of chapter.mcqs) {
    const selected = answers[q.id];
    if (selected === undefined || selected === null || selected < 0 || selected > 3) {
      unansweredCount += 1;
    } else {
      cleanAnswers[q.id] = selected;
      if (selected === q.correctIndex) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }
  }

  const totalQuestions = chapter.mcqs.length;
  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const gradeInfo = getGradeInfo(percentage);
  const safeDuration = Math.max(0, Math.round(durationSeconds));

  return {
    id: `${chapter.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    chapterId: chapter.id,
    chapterTitleOdia: chapter.titleOdia,
    chapterNumberLabel: chapter.numberLabel,
    student: normalizeStudentInfo(student),
    answers: cleanAnswers,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    percentage,
    grade: gradeInfo.grade,
    gradeLabelOdia: gradeInfo.labelOdia,
    durationSeconds: safeDuration,
    submittedAt,
  };
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function getBestScoreForChapter(
  attempts: SavedAttempt[],
  chapterId: string
): SavedAttempt | undefined {
  let best: SavedAttempt | undefined;
  for (const attempt of attempts) {
    if (attempt.chapterId !== chapterId) continue;
    if (
      !best ||
      attempt.percentage > best.percentage ||
      (attempt.percentage === best.percentage &&
        attempt.durationSeconds < best.durationSeconds)
    ) {
      best = attempt;
    }
  }
  return best;
}

export function filterAttempts(
  attempts: SavedAttempt[],
  query: string,
  chapterId: string
): SavedAttempt[] {
  const q = query.trim().toLowerCase();
  return attempts.filter((attempt) => {
    if (chapterId && chapterId !== 'all' && attempt.chapterId !== chapterId) {
      return false;
    }
    if (!q) return true;
    return (
      attempt.student.name.toLowerCase().includes(q) ||
      attempt.student.schoolName.toLowerCase().includes(q) ||
      attempt.student.rollNo.toLowerCase().includes(q) ||
      attempt.chapterTitleOdia.toLowerCase().includes(q) ||
      attempt.chapterNumberLabel.toLowerCase().includes(q)
    );
  });
}

export interface ReportKeySummary {
  all: number;
  correct: number;
  wrong: number;
  unanswered: number;
}

export function buildReportKeySummary(
  chapter: Chapter,
  answers: Record<number, number>
): ReportKeySummary {
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  for (const q of chapter.mcqs) {
    const selected = answers[q.id];
    if (selected === undefined || selected === null) {
      unanswered += 1;
    } else if (selected === q.correctIndex) {
      correct += 1;
    } else {
      wrong += 1;
    }
  }
  return {
    all: chapter.mcqs.length,
    correct,
    wrong,
    unanswered,
  };
}

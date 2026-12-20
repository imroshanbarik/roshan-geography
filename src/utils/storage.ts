import type { SavedAttempt, StudentInfo } from '../types';

export const SCORES_STORAGE_KEY = 'rb_geo10_saved_attempts_v1';
export const STUDENT_STORAGE_KEY = 'rb_geo10_last_student_v1';

function isValidAttempt(item: unknown): item is SavedAttempt {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Partial<SavedAttempt>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.chapterId === 'string' &&
    typeof candidate.totalQuestions === 'number' &&
    typeof candidate.correctCount === 'number' &&
    typeof candidate.percentage === 'number' &&
    candidate.student !== undefined &&
    typeof candidate.student.name === 'string' &&
    typeof candidate.student.schoolName === 'string' &&
    typeof candidate.student.rollNo === 'string'
  );
}

export function loadSavedAttempts(): SavedAttempt[] {
  try {
    const raw = window.localStorage.getItem(SCORES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isValidAttempt)
      .sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: SavedAttempt): SavedAttempt[] {
  const existing = loadSavedAttempts().filter((a) => a.id !== attempt.id);
  const updated = [attempt, ...existing];
  try {
    window.localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Storage full or unavailable; keep in-memory return value
  }
  return updated;
}

export function deleteAttempt(attemptId: string): SavedAttempt[] {
  const updated = loadSavedAttempts().filter((a) => a.id !== attemptId);
  try {
    window.localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage error
  }
  return updated;
}

export function clearAllAttempts(): SavedAttempt[] {
  try {
    window.localStorage.removeItem(SCORES_STORAGE_KEY);
  } catch {
    // Ignore storage error
  }
  return [];
}

export function loadLastStudentInfo(): StudentInfo {
  try {
    const raw = window.localStorage.getItem(STUDENT_STORAGE_KEY);
    if (!raw) return { name: '', schoolName: '', rollNo: '' };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { name: '', schoolName: '', rollNo: '' };
    }
    const candidate = parsed as Partial<StudentInfo>;
    return {
      name: typeof candidate.name === 'string' ? candidate.name : '',
      schoolName:
        typeof candidate.schoolName === 'string' ? candidate.schoolName : '',
      rollNo: typeof candidate.rollNo === 'string' ? candidate.rollNo : '',
    };
  } catch {
    return { name: '', schoolName: '', rollNo: '' };
  }
}

export function saveLastStudentInfo(info: StudentInfo): void {
  try {
    window.localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(info));
  } catch {
    // Ignore storage error
  }
}

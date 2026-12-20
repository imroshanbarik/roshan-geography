export interface McqQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface ShortQuestion {
  id: number;
  question: string;
  answer: string[];
}

export interface LongQuestion {
  id: number;
  question: string;
  answer: string[];
}

export interface DifferenceItem {
  id: number;
  title: string;
  leftHeading: string;
  rightHeading: string;
  rows: Array<{ left: string; right: string }>;
}

export type ChapterAccent =
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'teal'
  | 'rose'
  | 'sky'
  | 'violet'
  | 'orange'
  | 'lime'
  | 'cyan'
  | 'fuchsia'
  | 'blue';

export interface Chapter {
  id: string;
  numberLabel: string;
  unitLabel: string;
  titleOdia: string;
  titleEnglish: string;
  summaryOdia: string;
  accent: ChapterAccent;
  iconName:
    | 'compass'
    | 'mountain'
    | 'layers'
    | 'trees'
    | 'paw'
    | 'droplets'
    | 'gem'
    | 'zap'
    | 'wheat'
    | 'factory'
    | 'train'
    | 'cloud-lightning';
  mcqs: McqQuestion[];
  shortQuestions: ShortQuestion[];
  longQuestions: LongQuestion[];
  differences: DifferenceItem[];
}

export interface StudentInfo {
  name: string;
  schoolName: string;
  rollNo: string;
}

export interface StudentFormErrors {
  name?: string;
  schoolName?: string;
  rollNo?: string;
}

export interface SavedAttempt {
  id: string;
  chapterId: string;
  chapterTitleOdia: string;
  chapterNumberLabel: string;
  student: StudentInfo;
  answers: Record<number, number>;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  percentage: number;
  grade: string;
  gradeLabelOdia: string;
  durationSeconds: number;
  submittedAt: string;
}

export type AppView =
  | 'home'
  | 'chapter'
  | 'quiz'
  | 'report'
  | 'scores'
  | 'study-hub';

export type ChapterTab = 'mcq' | 'short' | 'long' | 'difference';

export type StudyHubMode = 'short' | 'long' | 'difference';

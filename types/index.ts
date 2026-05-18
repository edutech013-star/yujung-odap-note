export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface AnalysisResult {
  topic: string;
  concepts: string[];
  conceptSummary: string;
  fillInBlanks: FillInBlankQuestion[];
  similarProblems: GeneratedProblem[];
}

export interface FillInBlankQuestion {
  question: string;
  answer: string;
}

export interface GeneratedProblem {
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface AppState {
  subject: Subject | null;
  uploadedImage: string | null;
  analysisResult: AnalysisResult | null;
  problemCount: number;
  isLoading: boolean;
  error: string | null;
}

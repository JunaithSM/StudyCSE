export type QuestionType = '2marks' | '13marks' | '15marks';

export interface Question {
  id: string;
  unitId: number;
  unitName: string;
  type: QuestionType;
  question: string;
  answer: string; // Markdown supported or well-structured HTML string
  keywords: string[];
  markingScheme?: string[];
  diagramDescription?: string;
}

export interface Unit {
  id: number;
  code: string;
  title: string;
  description: string;
}

export interface QuestionNote {
  questionId: string;
  text: string;
  updatedAt: string;
}

export interface StudyStatus {
  completedQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  notes: Record<string, string>; // questionId -> notesText
}

export interface MockExamPaper {
  id: string;
  generatedAt: string;
  partA: Question[]; // 10 questions (2 from each of 5 units)
  partB: Question[]; // 5 questions (1 from each unit, with OR optional choice if we want to simulate AU pattern)
  partC: Question[]; // 1 question (usually Unit IV or V comprehensive 15-marker)
}

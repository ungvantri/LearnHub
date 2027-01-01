export type QuizOptionResponse = {
  text: string;
  isCorrect: boolean;
};

export type QuizQuestionResponse = {
  id: string;
  questionText: string;
  type: 'single_choice' | 'multiple_choice' | 'true_false';
  options: QuizOptionResponse[];
  explanation: string | null;
  points: number;
};

export type QuizResponse = {
  id: string;
  course: string;
  lesson: string;
  title: string;
  description: string | null;
  questions: QuizQuestionResponse[];
  passingScore: number;
  timeLimitMinutes: number | null;
  maxAttempts: number | null;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type QuizPublicOptionResponse = {
  text: string;
};

export type QuizPublicQuestionResponse = {
  id: string;
  questionText: string;
  type: 'single_choice' | 'multiple_choice' | 'true_false';
  options: QuizPublicOptionResponse[];
  points: number;
};

export type QuizPublicResponse = {
  id: string;
  course: string;
  lesson: string;
  title: string;
  description: string | null;
  questions: QuizPublicQuestionResponse[];
  passingScore: number;
  timeLimitMinutes: number | null;
  maxAttempts: number | null;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
};

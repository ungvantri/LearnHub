export type QuizAnswerResponse = {
  questionId: string;
  selectedOptionIndexes: number[];
  isCorrect: boolean;
  pointsEarned: number;
};

export type QuizAttemptResponse = {
  id: string;
  quiz: string;
  course: string;
  student: string;
  answers: QuizAnswerResponse[];
  score: number;
  totalPoints: number;
  percentage: number;
  passed: boolean;
  startedAt: Date;
  submittedAt: Date;
  createdAt: Date;
  updatedAt: Date;
};
export type SubmissionResponse = {
  id: string;
  assignment: string;
  course: string;
  student: string;
  content: string | null;
  attachments: string[];
  status: 'submitted' | 'graded' | 'returned';
  score: number | null;
  feedback: string | null;
  gradedBy: string | null;
  gradedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

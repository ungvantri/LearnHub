export type EnrollmentResponse = {
  id: string;
  student: string;
  course: string;
  status: 'active' | 'completed' | 'cancelled';
  enrolledAt: Date;
  completedAt: Date | null;
  completedLessons: string[];
  lastWatchedLesson: string | null;
  progressPercent: number;
  createdAt: Date;
  updatedAt: Date;
};

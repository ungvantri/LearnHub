export type NotificationResponse = {
  id: string;
  recipient: string;
  title: string;
  message: string;
  type: 'enrollment' | 'course_update' | 'assignment' | 'payment' | 'system';
  link: string | null;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

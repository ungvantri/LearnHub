import { z } from 'zod';

export const notificationIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const listNotificationsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  isRead: z.coerce.boolean().optional(),
  type: z.enum(['enrollment', 'course_update', 'assignment', 'payment', 'system']).optional(),
});

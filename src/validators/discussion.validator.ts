import { z } from 'zod';

export const discussionIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createDiscussionSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  title: z.string().trim().min(1, 'Title is required').max(200, 'Title cannot exceed 200 characters'),
  content: z.string().trim().min(1, 'Content is required').max(4000, 'Content cannot exceed 4000 characters'),
});

export const updateDiscussionSchema = z.object({
  title: z.string().trim().min(1, 'Title cannot be empty').max(200, 'Title cannot exceed 200 characters').optional(),
  content: z.string().trim().min(1, 'Content cannot be empty').max(4000, 'Content cannot exceed 4000 characters').optional(),
  isResolved: z.boolean().optional(),
});

export const addDiscussionReplySchema = z.object({
  content: z.string().trim().min(1, 'Reply content is required').max(2000, 'Reply cannot exceed 2000 characters'),
});

export const listDiscussionsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  isResolved: z.coerce.boolean().optional(),
});

import { z } from 'zod';

export const noteIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createNoteSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  timestampSeconds: z.number().min(0).default(0),
  content: z.string().trim().min(1, 'Note content is required').max(3000, 'Note cannot exceed 3000 characters'),
});

export const updateNoteSchema = z.object({
  timestampSeconds: z.number().min(0).optional(),
  content: z.string().trim().min(1, 'Note content cannot be empty').max(3000, 'Note cannot exceed 3000 characters').optional(),
});

export const listNotesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
});

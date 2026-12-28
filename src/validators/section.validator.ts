import { z } from 'zod';

export const sectionIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createSectionSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  title: z.string().trim().min(1, 'Section title is required').max(150, 'Section title cannot exceed 150 characters'),
  order: z.number().int().min(0).default(0),
});

export const updateSectionSchema = z.object({
  title: z.string().trim().min(1, 'Section title cannot be empty').max(150, 'Section title cannot exceed 150 characters').optional(),
  order: z.number().int().min(0).optional(),
});

export const reorderSectionsSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  sectionIds: z.array(z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')).min(1, 'Section IDs are required'),
});

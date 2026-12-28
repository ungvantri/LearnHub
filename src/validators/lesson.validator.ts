import { z } from 'zod';

export const lessonIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createLessonSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  section: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  title: z.string().trim().min(1, 'Lesson title is required').max(150, 'Lesson title cannot exceed 150 characters'),
  type: z.enum(['video', 'article', 'quiz']).default('video'),
  videoUrl: z.url('Invalid video URL').trim().optional(),
  duration: z.number().min(0).default(0),
  content: z.string().optional(),
  resources: z
    .array(
      z.object({
        title: z.string().trim().min(1, 'Resource title is required'),
        url: z.url('Invalid resource URL').trim(),
      })
    )
    .default([]),
  isFreePreview: z.boolean().default(false),
  order: z.number().int().min(0).default(0),
});

export const updateLessonSchema = z.object({
  section: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  title: z.string().trim().min(1, 'Lesson title cannot be empty').max(150, 'Lesson title cannot exceed 150 characters').optional(),
  type: z.enum(['video', 'article', 'quiz']).optional(),
  videoUrl: z.url('Invalid video URL').trim().optional(),
  duration: z.number().min(0).optional(),
  content: z.string().optional(),
  resources: z
    .array(
      z.object({
        title: z.string().trim().min(1, 'Resource title is required'),
        url: z.url('Invalid resource URL').trim(),
      })
    )
    .optional(),
  isFreePreview: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
});

export const reorderLessonsSchema = z.object({
  section: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  lessonIds: z.array(z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')).min(1, 'Lesson IDs are required'),
});

import { z } from 'zod';

export const assignmentIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createAssignmentSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  title: z.string().trim().min(1, 'Assignment title is required').max(150, 'Title cannot exceed 150 characters'),
  instructions: z.string().trim().min(1, 'Instructions are required'),
  attachments: z.array(z.url('Invalid attachment URL').trim()).default([]),
  maxScore: z.number().min(1).default(100),
  dueDate: z.coerce.date().optional(),
  allowedFileTypes: z.array(z.string().trim().min(1)).default(['.pdf', '.zip', '.docx']),
  maxFileSizeMb: z.number().min(1).default(20),
});

export const updateAssignmentSchema = z.object({
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  title: z.string().trim().min(1, 'Assignment title cannot be empty').max(150, 'Title cannot exceed 150 characters').optional(),
  instructions: z.string().trim().min(1).optional(),
  attachments: z.array(z.url('Invalid attachment URL').trim()).optional(),
  maxScore: z.number().min(1).optional(),
  dueDate: z.coerce.date().optional(),
  allowedFileTypes: z.array(z.string().trim().min(1)).optional(),
  maxFileSizeMb: z.number().min(1).optional(),
});

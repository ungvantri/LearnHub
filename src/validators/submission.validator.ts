import { z } from 'zod';

export const submissionIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createSubmissionSchema = z
  .object({
    assignment: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
    content: z.string().trim().optional(),
    attachments: z.array(z.url('Invalid attachment URL').trim()).default([]),
  })
  .refine((data) => Boolean(data.content) || data.attachments.length > 0, {
    message: 'Submission must include content or at least one attachment',
  });

export const gradeSubmissionSchema = z.object({
  status: z.enum(['graded', 'returned']).default('graded'),
  score: z.number().min(0, 'Score cannot be negative'),
  feedback: z.string().trim().optional(),
});

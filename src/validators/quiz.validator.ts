import { z } from 'zod';

export const quizIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createQuizSchema = z.object({
  course: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  lesson: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
  title: z.string().trim().min(1, 'Quiz title is required').max(150, 'Quiz title cannot exceed 150 characters'),
  description: z.string().trim().optional(),
  questions: z
    .array(
      z.object({
        questionText: z.string().trim().min(1, 'Question text is required'),
        type: z.enum(['single_choice', 'multiple_choice', 'true_false']).default('single_choice'),
        options: z
          .array(
            z.object({
              text: z.string().trim().min(1, 'Option text is required'),
              isCorrect: z.boolean().default(false),
            })
          )
          .min(2, 'A question must have at least 2 options'),
        explanation: z.string().trim().optional(),
        points: z.number().int().min(1).default(1),
      })
    )
    .default([]),
  passingScore: z.number().min(0).max(100).default(70),
  timeLimitMinutes: z.number().int().min(1).optional(),
  maxAttempts: z.number().int().min(1).optional(),
  isPublished: z.boolean().default(false),
});

export const updateQuizSchema = z.object({
  title: z.string().trim().min(1, 'Quiz title cannot be empty').max(150, 'Quiz title cannot exceed 150 characters').optional(),
  description: z.string().trim().optional(),
  questions: z
    .array(
      z.object({
        questionText: z.string().trim().min(1, 'Question text is required'),
        type: z.enum(['single_choice', 'multiple_choice', 'true_false']).default('single_choice'),
        options: z
          .array(
            z.object({
              text: z.string().trim().min(1, 'Option text is required'),
              isCorrect: z.boolean().default(false),
            })
          )
          .min(2, 'A question must have at least 2 options'),
        explanation: z.string().trim().optional(),
        points: z.number().int().min(1).default(1),
      })
    )
    .optional(),
  passingScore: z.number().min(0).max(100).optional(),
  timeLimitMinutes: z.number().int().min(1).optional(),
  maxAttempts: z.number().int().min(1).optional(),
  isPublished: z.boolean().optional(),
});

export const submitQuizAttemptSchema = z.object({
  startedAt: z.coerce.date().optional(),
  answers: z
    .array(
      z.object({
        questionId: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
        selectedOptionIndexes: z.array(z.number().int().min(0)).default([]),
      })
    )
    .min(1, 'At least one answer is required'),
});

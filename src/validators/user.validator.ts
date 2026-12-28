import { z } from 'zod';

export const userIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1, 'Name cannot be empty').max(100, 'Name cannot exceed 100 characters').optional(),
  avatar: z.url('Invalid avatar URL').trim().optional(),
  bio: z.string().trim().max(500, 'Bio cannot exceed 500 characters').optional(),
});

export const adminUpdateUserSchema = z.object({
  role: z.enum(['student', 'instructor', 'admin']).optional(),
  isVerified: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export const listUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  role: z.enum(['student', 'instructor', 'admin']).optional(),
  isActive: z.coerce.boolean().optional(),
});

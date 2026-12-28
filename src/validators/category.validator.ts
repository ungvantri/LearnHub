import { z } from 'zod';

export const categoryIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(1, 'Category name is required').max(80, 'Category name cannot exceed 80 characters'),
  slug: z.string().trim().toLowerCase().min(1, 'Category slug is required').optional(),
  description: z.string().trim().max(300, 'Description cannot exceed 300 characters').optional(),
  icon: z.string().trim().optional(),
});

export const updateCategorySchema = z.object({
  name: z.string().trim().min(1, 'Category name cannot be empty').max(80, 'Category name cannot exceed 80 characters').optional(),
  slug: z.string().trim().toLowerCase().min(1, 'Category slug cannot be empty').optional(),
  description: z.string().trim().max(300, 'Description cannot exceed 300 characters').optional(),
  icon: z.string().trim().optional(),
});

export const listCategoriesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
});

import { z } from 'zod';

export const courseIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createCourseSchema = z.object({
    title: z.string().trim().min(1, 'Course title is required').max(150, 'Title cannot exceed 150 characters'),
    slug: z.string().trim().toLowerCase().min(1).optional(),
    shortDescription: z.string().trim().max(300, 'Short description cannot exceed 300 characters').optional(),
    description: z.string().trim().min(1, 'Course description is required'),
    thumbnail: z.url('Invalid thumbnail URL').trim().optional(),
    category: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
    level: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    price: z.number().min(0, 'Price cannot be negative').default(0),
    discountPrice: z.number().min(0, 'Discount price cannot be negative').optional(),
    status: z.enum(['draft', 'published', 'archived']).default('draft'),
    tags: z.array(z.string().trim().min(1)).default([]),
    requirements: z.array(z.string().trim().min(1)).default([]),
    objectives: z.array(z.string().trim().min(1)).default([]),
  })
  .refine((data) => data.discountPrice === undefined || data.discountPrice <= data.price,
    {
      message: 'Discount price cannot exceed original price',
      path: ['discountPrice'],
    }
  );

export const updateCourseSchema = z.object({
    title: z.string().trim().min(1, 'Course title cannot be empty').max(150, 'Title cannot exceed 150 characters').optional(),
    slug: z.string().trim().toLowerCase().min(1).optional(),
    shortDescription: z.string().trim().max(300, 'Short description cannot exceed 300 characters').optional(),
    description: z.string().trim().min(1).optional(),
    thumbnail: z.url('Invalid thumbnail URL').trim().optional(),
    category: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
    level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    price: z.number().min(0, 'Price cannot be negative').optional(),
    discountPrice: z.number().min(0, 'Discount price cannot be negative').optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
    tags: z.array(z.string().trim().min(1)).optional(),
    requirements: z.array(z.string().trim().min(1)).optional(),
    objectives: z.array(z.string().trim().min(1)).optional(),
  })
  .refine((data) => data.price === undefined || data.discountPrice === undefined || data.discountPrice <= data.price,
    {
      message: 'Discount price cannot exceed original price',
      path: ['discountPrice'],
    }
  );

export const listCoursesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  category: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  instructor: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format').optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  status: z.enum(['draft', 'published', 'archived']).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sortBy: z.enum(['newest', 'price_asc', 'price_desc', 'rating', 'popular']).default('newest'),
});

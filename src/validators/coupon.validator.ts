import { z } from 'zod';

export const couponIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createCouponSchema = z.object({
  code: z.string().trim().toUpperCase().min(1, 'Coupon code is required'),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.number().min(0, 'Discount value cannot be negative'),
  minOrderAmount: z.number().min(0).default(0),
  maxDiscountAmount: z.number().min(0).optional(),
  applicableCourses: z.array(z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')).default([]),
  usageLimit: z.number().int().min(1).optional(),
  startsAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
  isActive: z.boolean().default(true),
});

export const updateCouponSchema = z.object({
  code: z.string().trim().toUpperCase().min(1).optional(),
  discountType: z.enum(['percentage', 'fixed']).optional(),
  discountValue: z.number().min(0, 'Discount value cannot be negative').optional(),
  minOrderAmount: z.number().min(0).optional(),
  maxDiscountAmount: z.number().min(0).optional(),
  applicableCourses: z.array(z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')).optional(),
  usageLimit: z.number().int().min(1).optional(),
  startsAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
  isActive: z.boolean().optional(),
});

export const applyCouponSchema = z.object({
  code: z.string().trim().toUpperCase().min(1, 'Coupon code is required'),
  courseIds: z.array(z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')).min(1, 'At least one course is required'),
});

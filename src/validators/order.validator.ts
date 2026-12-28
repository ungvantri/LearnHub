import { z } from 'zod';

export const orderIdParamSchema = z.object({
  id: z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format'),
});

export const createOrderSchema = z.object({
  courseIds: z.array(z.string().trim().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')).min(1, 'Order must contain at least one course'),
  couponCode: z.string().trim().toUpperCase().optional(),
  paymentMethod: z.enum(['vnpay', 'momo', 'stripe', 'bank_transfer', 'free']),
});

export const updateOrderStatusSchema = z.object({
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']),
  transactionId: z.string().trim().optional(),
});

export const listOrdersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).optional(),
});

export type OrderItemResponse = {
  course: string;
  title: string;
  price: number;
};

export type OrderResponse = {
  id: string;
  orderCode: string;
  student: string;
  items: OrderItemResponse[];
  coupon: string | null;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  currency: string;
  paymentMethod: 'vnpay' | 'momo' | 'stripe' | 'bank_transfer' | 'free';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  transactionId: string | null;
  paidAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

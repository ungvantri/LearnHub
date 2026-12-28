import { Schema, model, type Model } from 'mongoose';

const orderItemSchema: Schema = new Schema(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const orderSchema: Schema = new Schema(
  {
    orderCode: {
      type: String,
      required: [true, 'Order code is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student is required'],
    },
    items: {
      type: [orderItemSchema],
      validate: {
        validator: (val: unknown[]) => val.length > 0,
        message: 'Order must contain at least one course',
      },
    },
    coupon: {
      type: Schema.Types.ObjectId,
      ref: 'Coupon',
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'VND',
      uppercase: true,
      trim: true,
    },
    paymentMethod: {
      type: String,
      enum: ['vnpay', 'momo', 'stripe', 'bank_transfer', 'free'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    transactionId: {
      type: String,
      trim: true,
    },
    paidAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const Order: Model<any> = model('Order', orderSchema);

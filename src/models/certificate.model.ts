import { Schema, model, type Model } from 'mongoose';

const certificateSchema: Schema = new Schema(
  {
    certificateCode: {
      type: String,
      required: [true, 'Certificate code is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student is required'],
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
    enrollment: {
      type: Schema.Types.ObjectId,
      ref: 'Enrollment',
      required: [true, 'Enrollment is required'],
      unique: true,
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
    pdfUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

certificateSchema.index({ student: 1, course: 1 }, { unique: true });

export const Certificate: Model<any> = model('Certificate', certificateSchema);

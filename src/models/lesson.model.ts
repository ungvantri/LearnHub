import { Schema, model } from 'mongoose';

const lessonResourceSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const lessonSchema = new Schema(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
    section: {
      type: Schema.Types.ObjectId,
      ref: 'Section',
      required: [true, 'Section is required'],
    },
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
      maxlength: [150, 'Lesson title cannot exceed 150 characters'],
    },
    type: {
      type: String,
      enum: ['video', 'article', 'quiz'],
      default: 'video',
    },
    videoUrl: {
      type: String,
      trim: true,
    },
    duration: {
      type: Number,
      default: 0,
      min: 0,
    },
    content: {
      type: String,
    },
    resources: {
      type: [lessonResourceSchema],
      default: [],
    },
    isFreePreview: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const Lesson = model('Lesson', lessonSchema);

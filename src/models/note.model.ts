import { Schema, model } from 'mongoose';

const noteSchema = new Schema(
  {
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
    lesson: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: [true, 'Lesson is required'],
    },
    timestampSeconds: {
      type: Number,
      default: 0,
      min: 0,
    },
    content: {
      type: String,
      required: [true, 'Note content is required'],
      trim: true,
      maxlength: [3000, 'Note cannot exceed 3000 characters'],
    },
  },
  {
    timestamps: true,
  }
);

export const Note = model('Note', noteSchema);

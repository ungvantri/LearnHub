import { Schema, model, type Model } from 'mongoose';

const assignmentSchema: Schema = new Schema(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
    lesson: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
    },
    title: {
      type: String,
      required: [true, 'Assignment title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    instructions: {
      type: String,
      required: [true, 'Instructions are required'],
      trim: true,
    },
    attachments: {
      type: [String],
      default: [],
    },
    maxScore: {
      type: Number,
      default: 100,
      min: 1,
    },
    dueDate: {
      type: Date,
    },
    allowedFileTypes: {
      type: [String],
      default: ['.pdf', '.zip', '.docx'],
    },
    maxFileSizeMb: {
      type: Number,
      default: 20,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

export const Assignment: Model<any> = model('Assignment', assignmentSchema);

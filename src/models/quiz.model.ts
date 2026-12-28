import { Schema, model, type Model } from 'mongoose';

const quizOptionSchema: Schema = new Schema(
  {
    text: {
      type: String,
      required: [true, 'Option text is required'],
      trim: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { _id: false }
);

const quizQuestionSchema: Schema = new Schema({
  questionText: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true,
  },
  type: {
    type: String,
    enum: ['single_choice', 'multiple_choice', 'true_false'],
    default: 'single_choice',
  },
  options: {
    type: [quizOptionSchema],
    validate: {
      validator: (val: unknown[]) => val.length >= 2,
      message: 'A question must have at least 2 options',
    },
  },
  explanation: {
    type: String,
    trim: true,
  },
  points: {
    type: Number,
    default: 1,
    min: [1, 'Points must be at least 1'],
  },
});

const quizSchema: Schema = new Schema(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
      index: true,
    },
    lesson: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: [true, 'Lesson is required'],
      unique: true,
    },
    title: {
      type: String,
      required: [true, 'Quiz title is required'],
      trim: true,
      maxlength: [150, 'Quiz title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      trim: true,
    },
    questions: {
      type: [quizQuestionSchema],
      default: [],
    },
    passingScore: {
      type: Number,
      default: 70,
      min: 0,
      max: 100,
    },
    timeLimitMinutes: {
      type: Number,
      min: 1,
    },
    maxAttempts: {
      type: Number,
      min: 1,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Quiz: Model<any> = model('Quiz', quizSchema);

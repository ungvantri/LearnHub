import { Schema, model, type Model } from 'mongoose';

const quizAnswerSchema: Schema = new Schema(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    selectedOptionIndexes: {
      type: [Number],
      default: [],
    },
    isCorrect: {
      type: Boolean,
      default: false,
    },
    pointsEarned: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { _id: false }
);

const quizAttemptSchema: Schema = new Schema(
  {
    quiz: {
      type: Schema.Types.ObjectId,
      ref: 'Quiz',
      required: [true, 'Quiz is required'],
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student is required'],
    },
    answers: {
      type: [quizAnswerSchema],
      default: [],
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    totalPoints: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      default: 0,
    },
    passed: {
      type: Boolean,
      required: true,
      default: false,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const QuizAttempt: Model<any> = model('QuizAttempt', quizAttemptSchema);

import { z, type ZodType } from 'zod';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from '../validators/auth.validator';
import {
  adminUpdateUserSchema,
  listUsersQuerySchema,
  updateProfileSchema,
  userIdParamSchema,
} from '../validators/user.validator';
import {
  categoryIdParamSchema,
  createCategorySchema,
  listCategoriesQuerySchema,
  updateCategorySchema,
} from '../validators/category.validator';
import {
  courseIdParamSchema,
  createCourseSchema,
  listCoursesQuerySchema,
  updateCourseSchema,
} from '../validators/course.validator';
import {
  createSectionSchema,
  reorderSectionsSchema,
  sectionIdParamSchema,
  updateSectionSchema,
} from '../validators/section.validator';
import {
  createLessonSchema,
  lessonIdParamSchema,
  reorderLessonsSchema,
  updateLessonSchema,
} from '../validators/lesson.validator';
import {
  applyCouponSchema,
  couponIdParamSchema,
  createCouponSchema,
  updateCouponSchema,
} from '../validators/coupon.validator';
import {
  createOrderSchema,
  listOrdersQuerySchema,
  orderIdParamSchema,
  updateOrderStatusSchema,
} from '../validators/order.validator';
import {
  enrollCourseSchema,
  enrollmentIdParamSchema,
  listEnrollmentsQuerySchema,
  updateEnrollmentProgressSchema,
} from '../validators/enrollment.validator';
import {
  createQuizSchema,
  quizIdParamSchema,
  submitQuizAttemptSchema,
  updateQuizSchema,
} from '../validators/quiz.validator';
import {
  assignmentIdParamSchema,
  createAssignmentSchema,
  updateAssignmentSchema,
} from '../validators/assignment.validator';
import {
  createSubmissionSchema,
  gradeSubmissionSchema,
  submissionIdParamSchema,
} from '../validators/submission.validator';
import {
  certificateIdParamSchema,
  issueCertificateSchema,
} from '../validators/certificate.validator';
import {
  createReviewSchema,
  listReviewsQuerySchema,
  reviewIdParamSchema,
  updateReviewSchema,
} from '../validators/review.validator';
import {
  addDiscussionReplySchema,
  createDiscussionSchema,
  discussionIdParamSchema,
  listDiscussionsQuerySchema,
  updateDiscussionSchema,
} from '../validators/discussion.validator';
import {
  createNoteSchema,
  listNotesQuerySchema,
  noteIdParamSchema,
  updateNoteSchema,
} from '../validators/note.validator';
import {
  listNotificationsQuerySchema,
  notificationIdParamSchema,
} from '../validators/notification.validator';

type OpenApiOperationConfig = {
  tags: string[];
  summary: string;
  auth?: boolean;
  params?: ZodType;
  query?: ZodType;
  body?: ZodType;
  status?: '200' | '201';
  responseData?: Record<string, any>;
};

const toOpenApiSchema = (schema: ZodType): Record<string, any> =>
  z.toJSONSchema(schema, {
    target: 'openapi-3.0',
    unrepresentable: 'any',
  }) as Record<string, any>;

const toParameters = (
  schema: ZodType | undefined,
  location: 'path' | 'query'
): Record<string, any>[] => {
  if (!schema) return [];
  const json = toOpenApiSchema(schema);
  const properties = (json.properties ?? {}) as Record<string, any>;
  const required = new Set<string>(json.required ?? []);

  return Object.entries(properties).map(([name, propSchema]) => ({
    name,
    in: location,
    required: location === 'path' ? true : required.has(name),
    schema: propSchema,
  }));
};

const ref = (name: string) => ({
  $ref: `#/components/schemas/${name}`,
});

const list = (name: string) => ({
  type: 'array',
  items: ref(name),
});

const paged = (name: string) => ({
  type: 'object',
  properties: {
    data: { type: 'array', items: ref(name) },
    page: { type: 'integer', example: 1 },
    limit: { type: 'integer', example: 10 },
    totalItems: { type: 'integer', example: 25 },
    totalPages: { type: 'integer', example: 3 },
    hasNextPage: { type: 'boolean', example: true },
    hasPrevPage: { type: 'boolean', example: false },
  },
});

const nullData = {
  nullable: true,
  example: null,
};

const apiResponseOf = (dataSchema: Record<string, any>) => ({
  type: 'object',
  properties: {
    success: { type: 'boolean', example: true },
    message: { type: 'string', example: 'Success' },
    data: dataSchema,
    errors: {
      type: 'array',
      items: { type: 'string' },
      example: [],
    },
    timestamp: {
      type: 'string',
      format: 'date-time',
      example: '2027-01-02T11:45:00.000Z',
    },
  },
});

const op = ({
  tags,
  summary,
  auth = true,
  params,
  query,
  body,
  status = '200',
  responseData = nullData,
}: OpenApiOperationConfig) => ({
  tags,
  summary,
  ...(auth ? { security: [{ bearerAuth: [] }] } : {}),
  parameters: [
    ...toParameters(params, 'path'),
    ...toParameters(query, 'query'),
  ],
  ...(body
    ? {
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: toOpenApiSchema(body),
            },
          },
        },
      }
    : {}),
  responses: {
    [status]: {
      description: status === '201' ? 'Created' : 'Success',
      content: {
        'application/json': {
          schema: apiResponseOf(responseData),
        },
      },
    },
    '400': {
      description: 'Validation error / Bad request',
      content: {
        'application/json': {
          schema: ref('ApiErrorResponse'),
        },
      },
    },
    ...(auth
      ? {
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: ref('ApiErrorResponse'),
              },
            },
          },
        }
      : {}),
  },
});

const idField = { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' };
const timestampFields = {
  createdAt: { type: 'string', format: 'date-time' },
  updatedAt: { type: 'string', format: 'date-time' },
};

export const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'LearnHub LMS API',
    version: '1.0.0',
    description:
      'REST API documentation for LearnHub LMS (ordered by recommended implementation sequence)',
  },
  servers: [
    {
      url: '/api/v1',
      description: 'API v1',
    },
  ],
  tags: [
    { name: '01. Auth', description: 'Giai đoạn 1 — Đăng ký, đăng nhập & mật khẩu' },
    { name: '02. Users', description: 'Giai đoạn 1 — Hồ sơ cá nhân & quản lý user' },
    { name: '03. Categories', description: 'Giai đoạn 2 — Danh mục khóa học' },
    { name: '04. Courses', description: 'Giai đoạn 2 — Quản lý & tìm kiếm khóa học' },
    { name: '05. Sections', description: 'Giai đoạn 2 — Chương học trong khóa học' },
    { name: '06. Lessons', description: 'Giai đoạn 2 — Bài học trong chương' },
    { name: '07. Coupons', description: 'Giai đoạn 3 — Mã giảm giá' },
    { name: '08. Orders', description: 'Giai đoạn 3 — Đơn hàng & thanh toán' },
    { name: '09. Enrollments', description: 'Giai đoạn 3 — Ghi danh & tiến độ học' },
    { name: '10. Quizzes', description: 'Giai đoạn 4 — Bài trắc nghiệm & làm bài' },
    { name: '11. Assignments', description: 'Giai đoạn 4 — Bài tập thực hành' },
    { name: '12. Submissions', description: 'Giai đoạn 4 — Nộp bài & chấm điểm' },
    { name: '13. Certificates', description: 'Giai đoạn 4 — Cấp & tra cứu chứng chỉ' },
    { name: '14. Reviews', description: 'Giai đoạn 5 — Đánh giá khóa học' },
    { name: '15. Discussions', description: 'Giai đoạn 5 — Hỏi đáp (Q&A) bài học' },
    { name: '16. Notes', description: 'Giai đoạn 5 — Ghi chú cá nhân khi học' },
    { name: '17. Notifications', description: 'Giai đoạn 5 — Thông báo hệ thống' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      ApiErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Validation failed' },
          data: nullData,
          errors: {
            type: 'array',
            items: { type: 'string' },
            example: ['Invalid email format'],
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            example: '2027-01-02T11:45:00.000Z',
          },
        },
      },
      UserResponse: {
        type: 'object',
        properties: {
          id: idField,
          name: { type: 'string', example: 'Nguyen Van A' },
          email: { type: 'string', format: 'email', example: 'user@learnhub.vn' },
          role: { type: 'string', enum: ['student', 'instructor', 'admin'] },
          avatar: { type: 'string', nullable: true, example: null },
          bio: { type: 'string', nullable: true, example: null },
          isVerified: { type: 'boolean', example: false },
          isActive: { type: 'boolean', example: true },
          ...timestampFields,
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          user: ref('UserResponse'),
          accessToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
          refreshToken: { type: 'string', nullable: true, example: null },
        },
      },
      CategoryResponse: {
        type: 'object',
        properties: {
          id: idField,
          name: { type: 'string', example: 'Web Development' },
          slug: { type: 'string', example: 'web-development' },
          description: { type: 'string', nullable: true },
          icon: { type: 'string', nullable: true },
          ...timestampFields,
        },
      },
      CourseResponse: {
        type: 'object',
        properties: {
          id: idField,
          title: { type: 'string', example: 'Node.js & TypeScript Mastery' },
          slug: { type: 'string', example: 'nodejs-typescript-mastery' },
          shortDescription: { type: 'string', nullable: true },
          description: { type: 'string' },
          thumbnail: { type: 'string', nullable: true },
          instructor: idField,
          category: idField,
          level: { type: 'string', enum: ['beginner', 'intermediate', 'advanced'] },
          price: { type: 'number', example: 499000 },
          discountPrice: { type: 'number', nullable: true, example: 299000 },
          status: { type: 'string', enum: ['draft', 'published', 'archived'] },
          tags: { type: 'array', items: { type: 'string' } },
          requirements: { type: 'array', items: { type: 'string' } },
          objectives: { type: 'array', items: { type: 'string' } },
          totalDuration: { type: 'number', example: 3600 },
          totalLessons: { type: 'number', example: 24 },
          ratingAverage: { type: 'number', example: 4.8 },
          ratingCount: { type: 'number', example: 120 },
          enrolledCount: { type: 'number', example: 350 },
          ...timestampFields,
        },
      },
      SectionResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          title: { type: 'string', example: 'Chapter 1: Getting Started' },
          order: { type: 'integer', example: 0 },
          ...timestampFields,
        },
      },
      LessonResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          section: idField,
          title: { type: 'string', example: 'Lesson 1: Introduction' },
          type: { type: 'string', enum: ['video', 'article', 'quiz'] },
          videoUrl: { type: 'string', nullable: true },
          duration: { type: 'number', example: 420 },
          content: { type: 'string', nullable: true },
          resources: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                url: { type: 'string' },
              },
            },
          },
          isFreePreview: { type: 'boolean', example: true },
          order: { type: 'integer', example: 0 },
          ...timestampFields,
        },
      },
      CouponResponse: {
        type: 'object',
        properties: {
          id: idField,
          code: { type: 'string', example: 'WELCOME20' },
          discountType: { type: 'string', enum: ['percentage', 'fixed'] },
          discountValue: { type: 'number', example: 20 },
          minOrderAmount: { type: 'number', example: 100000 },
          maxDiscountAmount: { type: 'number', nullable: true },
          applicableCourses: { type: 'array', items: idField },
          usageLimit: { type: 'integer', nullable: true },
          usedCount: { type: 'integer', example: 5 },
          startsAt: { type: 'string', format: 'date-time', nullable: true },
          expiresAt: { type: 'string', format: 'date-time', nullable: true },
          isActive: { type: 'boolean', example: true },
          ...timestampFields,
        },
      },
      CouponApplyResponse: {
        type: 'object',
        properties: {
          code: { type: 'string', example: 'WELCOME20' },
          subtotal: { type: 'number', example: 500000 },
          discountAmount: { type: 'number', example: 100000 },
          totalAmount: { type: 'number', example: 400000 },
        },
      },
      OrderResponse: {
        type: 'object',
        properties: {
          id: idField,
          orderCode: { type: 'string', example: 'ORD-20270102-001' },
          student: idField,
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                course: idField,
                title: { type: 'string' },
                price: { type: 'number' },
              },
            },
          },
          coupon: { type: 'string', nullable: true },
          subtotal: { type: 'number', example: 500000 },
          discountAmount: { type: 'number', example: 100000 },
          totalAmount: { type: 'number', example: 400000 },
          currency: { type: 'string', example: 'VND' },
          paymentMethod: {
            type: 'string',
            enum: ['vnpay', 'momo', 'stripe', 'bank_transfer', 'free'],
          },
          paymentStatus: {
            type: 'string',
            enum: ['pending', 'paid', 'failed', 'refunded'],
          },
          transactionId: { type: 'string', nullable: true },
          paidAt: { type: 'string', format: 'date-time', nullable: true },
          ...timestampFields,
        },
      },
      EnrollmentResponse: {
        type: 'object',
        properties: {
          id: idField,
          student: idField,
          course: idField,
          status: { type: 'string', enum: ['active', 'completed', 'cancelled'] },
          enrolledAt: { type: 'string', format: 'date-time' },
          completedAt: { type: 'string', format: 'date-time', nullable: true },
          completedLessons: { type: 'array', items: idField },
          lastWatchedLesson: { type: 'string', nullable: true },
          progressPercent: { type: 'number', example: 45 },
          ...timestampFields,
        },
      },
      QuizResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          lesson: idField,
          title: { type: 'string' },
          description: { type: 'string', nullable: true },
          questions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: idField,
                questionText: { type: 'string' },
                type: { type: 'string', enum: ['single_choice', 'multiple_choice', 'true_false'] },
                options: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      text: { type: 'string' },
                      isCorrect: { type: 'boolean' },
                    },
                  },
                },
                explanation: { type: 'string', nullable: true },
                points: { type: 'integer', example: 1 },
              },
            },
          },
          passingScore: { type: 'number', example: 70 },
          timeLimitMinutes: { type: 'integer', nullable: true },
          maxAttempts: { type: 'integer', nullable: true },
          isPublished: { type: 'boolean', example: true },
          ...timestampFields,
        },
      },
      QuizPublicResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          lesson: idField,
          title: { type: 'string' },
          description: { type: 'string', nullable: true },
          questions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: idField,
                questionText: { type: 'string' },
                type: { type: 'string', enum: ['single_choice', 'multiple_choice', 'true_false'] },
                options: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      text: { type: 'string' },
                    },
                  },
                },
                points: { type: 'integer', example: 1 },
              },
            },
          },
          passingScore: { type: 'number', example: 70 },
          timeLimitMinutes: { type: 'integer', nullable: true },
          maxAttempts: { type: 'integer', nullable: true },
          isPublished: { type: 'boolean', example: true },
          ...timestampFields,
        },
      },
      QuizAttemptResponse: {
        type: 'object',
        properties: {
          id: idField,
          quiz: idField,
          course: idField,
          student: idField,
          answers: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                questionId: idField,
                selectedOptionIndexes: { type: 'array', items: { type: 'integer' } },
                isCorrect: { type: 'boolean' },
                pointsEarned: { type: 'number' },
              },
            },
          },
          score: { type: 'number', example: 8 },
          totalPoints: { type: 'number', example: 10 },
          percentage: { type: 'number', example: 80 },
          passed: { type: 'boolean', example: true },
          startedAt: { type: 'string', format: 'date-time' },
          submittedAt: { type: 'string', format: 'date-time' },
          ...timestampFields,
        },
      },
      AssignmentResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          lesson: { type: 'string', nullable: true },
          title: { type: 'string' },
          instructions: { type: 'string' },
          attachments: { type: 'array', items: { type: 'string' } },
          maxScore: { type: 'number', example: 100 },
          dueDate: { type: 'string', format: 'date-time', nullable: true },
          allowedFileTypes: { type: 'array', items: { type: 'string' } },
          maxFileSizeMb: { type: 'number', example: 20 },
          ...timestampFields,
        },
      },
      SubmissionResponse: {
        type: 'object',
        properties: {
          id: idField,
          assignment: idField,
          course: idField,
          student: idField,
          content: { type: 'string', nullable: true },
          attachments: { type: 'array', items: { type: 'string' } },
          status: { type: 'string', enum: ['submitted', 'graded', 'returned'] },
          score: { type: 'number', nullable: true, example: 90 },
          feedback: { type: 'string', nullable: true },
          gradedBy: { type: 'string', nullable: true },
          gradedAt: { type: 'string', format: 'date-time', nullable: true },
          ...timestampFields,
        },
      },
      CertificateResponse: {
        type: 'object',
        properties: {
          id: idField,
          certificateCode: { type: 'string', example: 'CERT-2027-0001' },
          student: idField,
          course: idField,
          enrollment: idField,
          issuedAt: { type: 'string', format: 'date-time' },
          pdfUrl: { type: 'string', nullable: true },
          ...timestampFields,
        },
      },
      ReviewResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          student: idField,
          rating: { type: 'integer', example: 5 },
          comment: { type: 'string', nullable: true },
          ...timestampFields,
        },
      },
      DiscussionResponse: {
        type: 'object',
        properties: {
          id: idField,
          course: idField,
          lesson: idField,
          author: idField,
          title: { type: 'string' },
          content: { type: 'string' },
          replies: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: idField,
                author: idField,
                content: { type: 'string' },
                isInstructorReply: { type: 'boolean' },
                createdAt: { type: 'string', format: 'date-time' },
              },
            },
          },
          upvotes: { type: 'array', items: idField },
          isResolved: { type: 'boolean', example: false },
          ...timestampFields,
        },
      },
      NoteResponse: {
        type: 'object',
        properties: {
          id: idField,
          student: idField,
          course: idField,
          lesson: idField,
          timestampSeconds: { type: 'number', example: 125 },
          content: { type: 'string' },
          ...timestampFields,
        },
      },
      NotificationResponse: {
        type: 'object',
        properties: {
          id: idField,
          recipient: idField,
          title: { type: 'string' },
          message: { type: 'string' },
          type: {
            type: 'string',
            enum: ['enrollment', 'course_update', 'assignment', 'payment', 'system'],
          },
          link: { type: 'string', nullable: true },
          isRead: { type: 'boolean', example: false },
          readAt: { type: 'string', format: 'date-time', nullable: true },
          ...timestampFields,
        },
      },
    },
  },
  paths: {
    // 01. Auth
    '/auth/register': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Register a new account',
        auth: false,
        body: registerSchema,
        status: '201',
        responseData: ref('AuthResponse'),
      }),
    },
    '/auth/login': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Login',
        auth: false,
        body: loginSchema,
        responseData: ref('AuthResponse'),
      }),
    },
    '/auth/forgot-password': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Request password reset',
        auth: false,
        body: forgotPasswordSchema,
        responseData: nullData,
      }),
    },
    '/auth/reset-password': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Reset password with token',
        auth: false,
        body: resetPasswordSchema,
        responseData: nullData,
      }),
    },
    '/auth/change-password': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Change current user password',
        body: changePasswordSchema,
        responseData: nullData,
      }),
    },

    // 02. Users
    '/users/me': {
      get: op({
        tags: ['02. Users'],
        summary: 'Get current user profile',
        responseData: ref('UserResponse'),
      }),
      patch: op({
        tags: ['02. Users'],
        summary: 'Update current user profile',
        body: updateProfileSchema,
        responseData: ref('UserResponse'),
      }),
    },
    '/users': {
      get: op({
        tags: ['02. Users'],
        summary: 'List users (Admin)',
        query: listUsersQuerySchema,
        responseData: paged('UserResponse'),
      }),
    },
    '/users/{id}': {
      get: op({
        tags: ['02. Users'],
        summary: 'Get user by ID',
        params: userIdParamSchema,
        responseData: ref('UserResponse'),
      }),
      patch: op({
        tags: ['02. Users'],
        summary: 'Admin update user role/status',
        params: userIdParamSchema,
        body: adminUpdateUserSchema,
        responseData: ref('UserResponse'),
      }),
    },

    // 03. Categories
    '/categories': {
      post: op({
        tags: ['03. Categories'],
        summary: 'Create category',
        body: createCategorySchema,
        status: '201',
        responseData: ref('CategoryResponse'),
      }),
      get: op({
        tags: ['03. Categories'],
        summary: 'List categories',
        auth: false,
        query: listCategoriesQuerySchema,
        responseData: paged('CategoryResponse'),
      }),
    },
    '/categories/{id}': {
      get: op({
        tags: ['03. Categories'],
        summary: 'Get category by ID',
        auth: false,
        params: categoryIdParamSchema,
        responseData: ref('CategoryResponse'),
      }),
      patch: op({
        tags: ['03. Categories'],
        summary: 'Update category',
        params: categoryIdParamSchema,
        body: updateCategorySchema,
        responseData: ref('CategoryResponse'),
      }),
      delete: op({
        tags: ['03. Categories'],
        summary: 'Delete category',
        params: categoryIdParamSchema,
        responseData: nullData,
      }),
    },

    // 04. Courses
    '/courses': {
      post: op({
        tags: ['04. Courses'],
        summary: 'Create course',
        body: createCourseSchema,
        status: '201',
        responseData: ref('CourseResponse'),
      }),
      get: op({
        tags: ['04. Courses'],
        summary: 'List & filter courses',
        auth: false,
        query: listCoursesQuerySchema,
        responseData: paged('CourseResponse'),
      }),
    },
    '/courses/{id}': {
      get: op({
        tags: ['04. Courses'],
        summary: 'Get course detail',
        auth: false,
        params: courseIdParamSchema,
        responseData: ref('CourseResponse'),
      }),
      patch: op({
        tags: ['04. Courses'],
        summary: 'Update course',
        params: courseIdParamSchema,
        body: updateCourseSchema,
        responseData: ref('CourseResponse'),
      }),
      delete: op({
        tags: ['04. Courses'],
        summary: 'Delete course',
        params: courseIdParamSchema,
        responseData: nullData,
      }),
    },

    // 05. Sections
    '/sections': {
      post: op({
        tags: ['05. Sections'],
        summary: 'Create section',
        body: createSectionSchema,
        status: '201',
        responseData: ref('SectionResponse'),
      }),
    },
    '/sections/reorder': {
      patch: op({
        tags: ['05. Sections'],
        summary: 'Reorder sections',
        body: reorderSectionsSchema,
        responseData: list('SectionResponse'),
      }),
    },
    '/sections/{id}': {
      patch: op({
        tags: ['05. Sections'],
        summary: 'Update section',
        params: sectionIdParamSchema,
        body: updateSectionSchema,
        responseData: ref('SectionResponse'),
      }),
      delete: op({
        tags: ['05. Sections'],
        summary: 'Delete section',
        params: sectionIdParamSchema,
        responseData: nullData,
      }),
    },

    // 06. Lessons
    '/lessons': {
      post: op({
        tags: ['06. Lessons'],
        summary: 'Create lesson',
        body: createLessonSchema,
        status: '201',
        responseData: ref('LessonResponse'),
      }),
    },
    '/lessons/reorder': {
      patch: op({
        tags: ['06. Lessons'],
        summary: 'Reorder lessons',
        body: reorderLessonsSchema,
        responseData: list('LessonResponse'),
      }),
    },
    '/lessons/{id}': {
      get: op({
        tags: ['06. Lessons'],
        summary: 'Get lesson detail',
        params: lessonIdParamSchema,
        responseData: ref('LessonResponse'),
      }),
      patch: op({
        tags: ['06. Lessons'],
        summary: 'Update lesson',
        params: lessonIdParamSchema,
        body: updateLessonSchema,
        responseData: ref('LessonResponse'),
      }),
      delete: op({
        tags: ['06. Lessons'],
        summary: 'Delete lesson',
        params: lessonIdParamSchema,
        responseData: nullData,
      }),
    },

    // 07. Coupons
    '/coupons': {
      post: op({
        tags: ['07. Coupons'],
        summary: 'Create coupon',
        body: createCouponSchema,
        status: '201',
        responseData: ref('CouponResponse'),
      }),
    },
    '/coupons/apply': {
      post: op({
        tags: ['07. Coupons'],
        summary: 'Validate & apply coupon',
        body: applyCouponSchema,
        responseData: ref('CouponApplyResponse'),
      }),
    },
    '/coupons/{id}': {
      patch: op({
        tags: ['07. Coupons'],
        summary: 'Update coupon',
        params: couponIdParamSchema,
        body: updateCouponSchema,
        responseData: ref('CouponResponse'),
      }),
      delete: op({
        tags: ['07. Coupons'],
        summary: 'Delete coupon',
        params: couponIdParamSchema,
        responseData: nullData,
      }),
    },

    // 08. Orders
    '/orders': {
      post: op({
        tags: ['08. Orders'],
        summary: 'Create order',
        body: createOrderSchema,
        status: '201',
        responseData: ref('OrderResponse'),
      }),
      get: op({
        tags: ['08. Orders'],
        summary: 'List my orders',
        query: listOrdersQuerySchema,
        responseData: paged('OrderResponse'),
      }),
    },
    '/orders/{id}': {
      get: op({
        tags: ['08. Orders'],
        summary: 'Get order detail',
        params: orderIdParamSchema,
        responseData: ref('OrderResponse'),
      }),
    },
    '/orders/{id}/status': {
      patch: op({
        tags: ['08. Orders'],
        summary: 'Update order payment status',
        params: orderIdParamSchema,
        body: updateOrderStatusSchema,
        responseData: ref('OrderResponse'),
      }),
    },

    // 09. Enrollments
    '/enrollments': {
      post: op({
        tags: ['09. Enrollments'],
        summary: 'Enroll in a course',
        body: enrollCourseSchema,
        status: '201',
        responseData: ref('EnrollmentResponse'),
      }),
      get: op({
        tags: ['09. Enrollments'],
        summary: 'List my enrollments',
        query: listEnrollmentsQuerySchema,
        responseData: paged('EnrollmentResponse'),
      }),
    },
    '/enrollments/{id}': {
      get: op({
        tags: ['09. Enrollments'],
        summary: 'Get enrollment progress',
        params: enrollmentIdParamSchema,
        responseData: ref('EnrollmentResponse'),
      }),
    },
    '/enrollments/{id}/progress': {
      patch: op({
        tags: ['09. Enrollments'],
        summary: 'Update lesson completion progress',
        params: enrollmentIdParamSchema,
        body: updateEnrollmentProgressSchema,
        responseData: ref('EnrollmentResponse'),
      }),
    },

    // 10. Quizzes
    '/quizzes': {
      post: op({
        tags: ['10. Quizzes'],
        summary: 'Create quiz',
        body: createQuizSchema,
        status: '201',
        responseData: ref('QuizResponse'),
      }),
    },
    '/quizzes/{id}': {
      get: op({
        tags: ['10. Quizzes'],
        summary: 'Get quiz by ID',
        params: quizIdParamSchema,
        responseData: ref('QuizPublicResponse'),
      }),
      patch: op({
        tags: ['10. Quizzes'],
        summary: 'Update quiz',
        params: quizIdParamSchema,
        body: updateQuizSchema,
        responseData: ref('QuizResponse'),
      }),
      delete: op({
        tags: ['10. Quizzes'],
        summary: 'Delete quiz',
        params: quizIdParamSchema,
        responseData: nullData,
      }),
    },
    '/quizzes/{id}/attempts': {
      post: op({
        tags: ['10. Quizzes'],
        summary: 'Submit quiz attempt',
        params: quizIdParamSchema,
        body: submitQuizAttemptSchema,
        status: '201',
        responseData: ref('QuizAttemptResponse'),
      }),
      get: op({
        tags: ['10. Quizzes'],
        summary: 'List quiz attempts',
        params: quizIdParamSchema,
        responseData: list('QuizAttemptResponse'),
      }),
    },

    // 11. Assignments
    '/assignments': {
      post: op({
        tags: ['11. Assignments'],
        summary: 'Create assignment',
        body: createAssignmentSchema,
        status: '201',
        responseData: ref('AssignmentResponse'),
      }),
    },
    '/assignments/{id}': {
      get: op({
        tags: ['11. Assignments'],
        summary: 'Get assignment detail',
        params: assignmentIdParamSchema,
        responseData: ref('AssignmentResponse'),
      }),
      patch: op({
        tags: ['11. Assignments'],
        summary: 'Update assignment',
        params: assignmentIdParamSchema,
        body: updateAssignmentSchema,
        responseData: ref('AssignmentResponse'),
      }),
      delete: op({
        tags: ['11. Assignments'],
        summary: 'Delete assignment',
        params: assignmentIdParamSchema,
        responseData: nullData,
      }),
    },

    // 12. Submissions
    '/submissions': {
      post: op({
        tags: ['12. Submissions'],
        summary: 'Submit assignment',
        body: createSubmissionSchema,
        status: '201',
        responseData: ref('SubmissionResponse'),
      }),
    },
    '/submissions/{id}': {
      get: op({
        tags: ['12. Submissions'],
        summary: 'Get submission detail',
        params: submissionIdParamSchema,
        responseData: ref('SubmissionResponse'),
      }),
    },
    '/submissions/{id}/grade': {
      patch: op({
        tags: ['12. Submissions'],
        summary: 'Grade submission',
        params: submissionIdParamSchema,
        body: gradeSubmissionSchema,
        responseData: ref('SubmissionResponse'),
      }),
    },

    // 13. Certificates
    '/certificates': {
      post: op({
        tags: ['13. Certificates'],
        summary: 'Issue course completion certificate',
        body: issueCertificateSchema,
        status: '201',
        responseData: ref('CertificateResponse'),
      }),
    },
    '/certificates/{id}': {
      get: op({
        tags: ['13. Certificates'],
        summary: 'Get certificate detail',
        auth: false,
        params: certificateIdParamSchema,
        responseData: ref('CertificateResponse'),
      }),
    },

    // 14. Reviews
    '/reviews': {
      post: op({
        tags: ['14. Reviews'],
        summary: 'Create review',
        body: createReviewSchema,
        status: '201',
        responseData: ref('ReviewResponse'),
      }),
      get: op({
        tags: ['14. Reviews'],
        summary: 'List course reviews',
        auth: false,
        query: listReviewsQuerySchema,
        responseData: paged('ReviewResponse'),
      }),
    },
    '/reviews/{id}': {
      patch: op({
        tags: ['14. Reviews'],
        summary: 'Update review',
        params: reviewIdParamSchema,
        body: updateReviewSchema,
        responseData: ref('ReviewResponse'),
      }),
      delete: op({
        tags: ['14. Reviews'],
        summary: 'Delete review',
        params: reviewIdParamSchema,
        responseData: nullData,
      }),
    },

    // 15. Discussions
    '/discussions': {
      post: op({
        tags: ['15. Discussions'],
        summary: 'Create discussion',
        body: createDiscussionSchema,
        status: '201',
        responseData: ref('DiscussionResponse'),
      }),
      get: op({
        tags: ['15. Discussions'],
        summary: 'List discussions',
        query: listDiscussionsQuerySchema,
        responseData: paged('DiscussionResponse'),
      }),
    },
    '/discussions/{id}': {
      patch: op({
        tags: ['15. Discussions'],
        summary: 'Update discussion',
        params: discussionIdParamSchema,
        body: updateDiscussionSchema,
        responseData: ref('DiscussionResponse'),
      }),
      delete: op({
        tags: ['15. Discussions'],
        summary: 'Delete discussion',
        params: discussionIdParamSchema,
        responseData: nullData,
      }),
    },
    '/discussions/{id}/replies': {
      post: op({
        tags: ['15. Discussions'],
        summary: 'Reply to discussion',
        params: discussionIdParamSchema,
        body: addDiscussionReplySchema,
        status: '201',
        responseData: ref('DiscussionResponse'),
      }),
    },

    // 16. Notes
    '/notes': {
      post: op({
        tags: ['16. Notes'],
        summary: 'Create note',
        body: createNoteSchema,
        status: '201',
        responseData: ref('NoteResponse'),
      }),
      get: op({
        tags: ['16. Notes'],
        summary: 'List my notes',
        query: listNotesQuerySchema,
        responseData: paged('NoteResponse'),
      }),
    },
    '/notes/{id}': {
      patch: op({
        tags: ['16. Notes'],
        summary: 'Update note',
        params: noteIdParamSchema,
        body: updateNoteSchema,
        responseData: ref('NoteResponse'),
      }),
      delete: op({
        tags: ['16. Notes'],
        summary: 'Delete note',
        params: noteIdParamSchema,
        responseData: nullData,
      }),
    },

    // 17. Notifications
    '/notifications': {
      get: op({
        tags: ['17. Notifications'],
        summary: 'List my notifications',
        query: listNotificationsQuerySchema,
        responseData: paged('NotificationResponse'),
      }),
    },
    '/notifications/{id}/read': {
      patch: op({
        tags: ['17. Notifications'],
        summary: 'Mark notification as read',
        params: notificationIdParamSchema,
        responseData: ref('NotificationResponse'),
      }),
    },
  },
};

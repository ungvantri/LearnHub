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

const op = ({
  tags,
  summary,
  auth = true,
  params,
  query,
  body,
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
    '200': {
      description: 'Success',
      content: {
        'application/json': {
          schema: { $ref: '#/components/schemas/ApiResponse' },
        },
      },
    },
    '400': { description: 'Validation error / Bad request' },
    ...(auth ? { '401': { description: 'Unauthorized' } } : {}),
  },
});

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
      ApiResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          message: { type: 'string', example: 'Success' },
          data: { nullable: true },
          errors: {
            type: 'array',
            items: { type: 'string' },
            example: [],
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            example: '2027-01-01T13:40:00.000Z',
          },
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
      }),
    },
    '/auth/login': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Login',
        auth: false,
        body: loginSchema,
      }),
    },
    '/auth/forgot-password': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Request password reset',
        auth: false,
        body: forgotPasswordSchema,
      }),
    },
    '/auth/reset-password': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Reset password with token',
        auth: false,
        body: resetPasswordSchema,
      }),
    },
    '/auth/change-password': {
      post: op({
        tags: ['01. Auth'],
        summary: 'Change current user password',
        body: changePasswordSchema,
      }),
    },

    // 02. Users
    '/users/me': {
      get: op({ tags: ['02. Users'], summary: 'Get current user profile' }),
      patch: op({
        tags: ['02. Users'],
        summary: 'Update current user profile',
        body: updateProfileSchema,
      }),
    },
    '/users': {
      get: op({
        tags: ['02. Users'],
        summary: 'List users (Admin)',
        query: listUsersQuerySchema,
      }),
    },
    '/users/{id}': {
      get: op({
        tags: ['02. Users'],
        summary: 'Get user by ID',
        params: userIdParamSchema,
      }),
      patch: op({
        tags: ['02. Users'],
        summary: 'Admin update user role/status',
        params: userIdParamSchema,
        body: adminUpdateUserSchema,
      }),
    },

    // 03. Categories
    '/categories': {
      post: op({
        tags: ['03. Categories'],
        summary: 'Create category',
        body: createCategorySchema,
      }),
      get: op({
        tags: ['03. Categories'],
        summary: 'List categories',
        auth: false,
        query: listCategoriesQuerySchema,
      }),
    },
    '/categories/{id}': {
      get: op({
        tags: ['03. Categories'],
        summary: 'Get category by ID',
        auth: false,
        params: categoryIdParamSchema,
      }),
      patch: op({
        tags: ['03. Categories'],
        summary: 'Update category',
        params: categoryIdParamSchema,
        body: updateCategorySchema,
      }),
      delete: op({
        tags: ['03. Categories'],
        summary: 'Delete category',
        params: categoryIdParamSchema,
      }),
    },

    // 04. Courses
    '/courses': {
      post: op({
        tags: ['04. Courses'],
        summary: 'Create course',
        body: createCourseSchema,
      }),
      get: op({
        tags: ['04. Courses'],
        summary: 'List & filter courses',
        auth: false,
        query: listCoursesQuerySchema,
      }),
    },
    '/courses/{id}': {
      get: op({
        tags: ['04. Courses'],
        summary: 'Get course detail',
        auth: false,
        params: courseIdParamSchema,
      }),
      patch: op({
        tags: ['04. Courses'],
        summary: 'Update course',
        params: courseIdParamSchema,
        body: updateCourseSchema,
      }),
      delete: op({
        tags: ['04. Courses'],
        summary: 'Delete course',
        params: courseIdParamSchema,
      }),
    },

    // 05. Sections
    '/sections': {
      post: op({
        tags: ['05. Sections'],
        summary: 'Create section',
        body: createSectionSchema,
      }),
    },
    '/sections/reorder': {
      patch: op({
        tags: ['05. Sections'],
        summary: 'Reorder sections',
        body: reorderSectionsSchema,
      }),
    },
    '/sections/{id}': {
      patch: op({
        tags: ['05. Sections'],
        summary: 'Update section',
        params: sectionIdParamSchema,
        body: updateSectionSchema,
      }),
      delete: op({
        tags: ['05. Sections'],
        summary: 'Delete section',
        params: sectionIdParamSchema,
      }),
    },

    // 06. Lessons
    '/lessons': {
      post: op({
        tags: ['06. Lessons'],
        summary: 'Create lesson',
        body: createLessonSchema,
      }),
    },
    '/lessons/reorder': {
      patch: op({
        tags: ['06. Lessons'],
        summary: 'Reorder lessons',
        body: reorderLessonsSchema,
      }),
    },
    '/lessons/{id}': {
      get: op({
        tags: ['06. Lessons'],
        summary: 'Get lesson detail',
        params: lessonIdParamSchema,
      }),
      patch: op({
        tags: ['06. Lessons'],
        summary: 'Update lesson',
        params: lessonIdParamSchema,
        body: updateLessonSchema,
      }),
      delete: op({
        tags: ['06. Lessons'],
        summary: 'Delete lesson',
        params: lessonIdParamSchema,
      }),
    },

    // 07. Coupons
    '/coupons': {
      post: op({
        tags: ['07. Coupons'],
        summary: 'Create coupon',
        body: createCouponSchema,
      }),
    },
    '/coupons/apply': {
      post: op({
        tags: ['07. Coupons'],
        summary: 'Validate & apply coupon',
        body: applyCouponSchema,
      }),
    },
    '/coupons/{id}': {
      patch: op({
        tags: ['07. Coupons'],
        summary: 'Update coupon',
        params: couponIdParamSchema,
        body: updateCouponSchema,
      }),
      delete: op({
        tags: ['07. Coupons'],
        summary: 'Delete coupon',
        params: couponIdParamSchema,
      }),
    },

    // 08. Orders
    '/orders': {
      post: op({
        tags: ['08. Orders'],
        summary: 'Create order',
        body: createOrderSchema,
      }),
      get: op({
        tags: ['08. Orders'],
        summary: 'List my orders',
        query: listOrdersQuerySchema,
      }),
    },
    '/orders/{id}': {
      get: op({
        tags: ['08. Orders'],
        summary: 'Get order detail',
        params: orderIdParamSchema,
      }),
    },
    '/orders/{id}/status': {
      patch: op({
        tags: ['08. Orders'],
        summary: 'Update order payment status',
        params: orderIdParamSchema,
        body: updateOrderStatusSchema,
      }),
    },

    // 09. Enrollments
    '/enrollments': {
      post: op({
        tags: ['09. Enrollments'],
        summary: 'Enroll in a course',
        body: enrollCourseSchema,
      }),
      get: op({
        tags: ['09. Enrollments'],
        summary: 'List my enrollments',
        query: listEnrollmentsQuerySchema,
      }),
    },
    '/enrollments/{id}': {
      get: op({
        tags: ['09. Enrollments'],
        summary: 'Get enrollment progress',
        params: enrollmentIdParamSchema,
      }),
    },
    '/enrollments/{id}/progress': {
      patch: op({
        tags: ['09. Enrollments'],
        summary: 'Update lesson completion progress',
        params: enrollmentIdParamSchema,
        body: updateEnrollmentProgressSchema,
      }),
    },

    // 10. Quizzes
    '/quizzes': {
      post: op({
        tags: ['10. Quizzes'],
        summary: 'Create quiz',
        body: createQuizSchema,
      }),
    },
    '/quizzes/{id}': {
      get: op({
        tags: ['10. Quizzes'],
        summary: 'Get quiz by ID',
        params: quizIdParamSchema,
      }),
      patch: op({
        tags: ['10. Quizzes'],
        summary: 'Update quiz',
        params: quizIdParamSchema,
        body: updateQuizSchema,
      }),
      delete: op({
        tags: ['10. Quizzes'],
        summary: 'Delete quiz',
        params: quizIdParamSchema,
      }),
    },
    '/quizzes/{id}/attempts': {
      post: op({
        tags: ['10. Quizzes'],
        summary: 'Submit quiz attempt',
        params: quizIdParamSchema,
        body: submitQuizAttemptSchema,
      }),
      get: op({
        tags: ['10. Quizzes'],
        summary: 'List quiz attempts',
        params: quizIdParamSchema,
      }),
    },

    // 11. Assignments
    '/assignments': {
      post: op({
        tags: ['11. Assignments'],
        summary: 'Create assignment',
        body: createAssignmentSchema,
      }),
    },
    '/assignments/{id}': {
      get: op({
        tags: ['11. Assignments'],
        summary: 'Get assignment detail',
        params: assignmentIdParamSchema,
      }),
      patch: op({
        tags: ['11. Assignments'],
        summary: 'Update assignment',
        params: assignmentIdParamSchema,
        body: updateAssignmentSchema,
      }),
      delete: op({
        tags: ['11. Assignments'],
        summary: 'Delete assignment',
        params: assignmentIdParamSchema,
      }),
    },

    // 12. Submissions
    '/submissions': {
      post: op({
        tags: ['12. Submissions'],
        summary: 'Submit assignment',
        body: createSubmissionSchema,
      }),
    },
    '/submissions/{id}': {
      get: op({
        tags: ['12. Submissions'],
        summary: 'Get submission detail',
        params: submissionIdParamSchema,
      }),
    },
    '/submissions/{id}/grade': {
      patch: op({
        tags: ['12. Submissions'],
        summary: 'Grade submission',
        params: submissionIdParamSchema,
        body: gradeSubmissionSchema,
      }),
    },

    // 13. Certificates
    '/certificates': {
      post: op({
        tags: ['13. Certificates'],
        summary: 'Issue course completion certificate',
        body: issueCertificateSchema,
      }),
    },
    '/certificates/{id}': {
      get: op({
        tags: ['13. Certificates'],
        summary: 'Get certificate detail',
        auth: false,
        params: certificateIdParamSchema,
      }),
    },

    // 14. Reviews
    '/reviews': {
      post: op({
        tags: ['14. Reviews'],
        summary: 'Create review',
        body: createReviewSchema,
      }),
      get: op({
        tags: ['14. Reviews'],
        summary: 'List course reviews',
        auth: false,
        query: listReviewsQuerySchema,
      }),
    },
    '/reviews/{id}': {
      patch: op({
        tags: ['14. Reviews'],
        summary: 'Update review',
        params: reviewIdParamSchema,
        body: updateReviewSchema,
      }),
      delete: op({
        tags: ['14. Reviews'],
        summary: 'Delete review',
        params: reviewIdParamSchema,
      }),
    },

    // 15. Discussions
    '/discussions': {
      post: op({
        tags: ['15. Discussions'],
        summary: 'Create discussion',
        body: createDiscussionSchema,
      }),
      get: op({
        tags: ['15. Discussions'],
        summary: 'List discussions',
        query: listDiscussionsQuerySchema,
      }),
    },
    '/discussions/{id}': {
      patch: op({
        tags: ['15. Discussions'],
        summary: 'Update discussion',
        params: discussionIdParamSchema,
        body: updateDiscussionSchema,
      }),
      delete: op({
        tags: ['15. Discussions'],
        summary: 'Delete discussion',
        params: discussionIdParamSchema,
      }),
    },
    '/discussions/{id}/replies': {
      post: op({
        tags: ['15. Discussions'],
        summary: 'Reply to discussion',
        params: discussionIdParamSchema,
        body: addDiscussionReplySchema,
      }),
    },

    // 16. Notes
    '/notes': {
      post: op({
        tags: ['16. Notes'],
        summary: 'Create note',
        body: createNoteSchema,
      }),
      get: op({
        tags: ['16. Notes'],
        summary: 'List my notes',
        query: listNotesQuerySchema,
      }),
    },
    '/notes/{id}': {
      patch: op({
        tags: ['16. Notes'],
        summary: 'Update note',
        params: noteIdParamSchema,
        body: updateNoteSchema,
      }),
      delete: op({
        tags: ['16. Notes'],
        summary: 'Delete note',
        params: noteIdParamSchema,
      }),
    },

    // 17. Notifications
    '/notifications': {
      get: op({
        tags: ['17. Notifications'],
        summary: 'List my notifications',
        query: listNotificationsQuerySchema,
      }),
    },
    '/notifications/{id}/read': {
      patch: op({
        tags: ['17. Notifications'],
        summary: 'Mark notification as read',
        params: notificationIdParamSchema,
      }),
    },
  },
};

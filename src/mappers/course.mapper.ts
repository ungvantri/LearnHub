export type CourseResponse = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  thumbnail: string | null;
  instructor: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  discountPrice: number | null;
  status: 'draft' | 'published' | 'archived';
  tags: string[];
  requirements: string[];
  objectives: string[];
  totalDuration: number;
  totalLessons: number;
  ratingAverage: number;
  ratingCount: number;
  enrolledCount: number;
  createdAt: Date;
  updatedAt: Date;
};


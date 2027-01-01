export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T | null;
  errors: string[];
  timestamp: string;
};


export type PageResponse<T> = {
  data: T[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export * from './todo';
export * from './category';

export type FilterStatus = 'all' | 'active' | 'completed';
export type SortBy = 'dueDate' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

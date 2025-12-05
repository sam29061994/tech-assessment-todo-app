export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  categoryId: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoDTO {
  title: string;
  description?: string;
  dueDate?: string | null;
  categoryId?: string | null;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
  dueDate?: string | null;
  categoryId?: string | null;
  completed?: boolean;
}

export type TodoSortField = 'dueDate' | 'createdAt';
export type SortOrder = 'asc' | 'desc';
export type CompletionFilter = 'all' | 'active' | 'completed';

export interface TodoQueryParams {
  completed?: CompletionFilter;
  categoryId?: string;
  sortBy?: TodoSortField;
  sortOrder?: SortOrder;
}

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

export interface CreateTodoPayload {
  title: string;
  description?: string;
  dueDate?: string | null;
  categoryId?: string | null;
}

export interface UpdateTodoPayload {
  id: string;
  title?: string;
  description?: string;
  dueDate?: string | null;
  categoryId?: string | null;
  completed?: boolean;
}

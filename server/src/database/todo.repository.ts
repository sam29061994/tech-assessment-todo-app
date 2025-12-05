import { db } from './database';
import { Todo, CreateTodoDTO, UpdateTodoDTO, TodoQueryParams } from '../models';
import { generateId } from '../utils';

export class TodoRepository {
  findAll(params: TodoQueryParams = {}): Todo[] {
    let todos = db.getAllTodos();

    // Filter by completion status
    if (params.completed === 'active') {
      todos = todos.filter(t => !t.completed);
    } else if (params.completed === 'completed') {
      todos = todos.filter(t => t.completed);
    }

    // Filter by category
    if (params.categoryId) {
      todos = todos.filter(t => t.categoryId === params.categoryId);
    }

    // Sort
    const sortField = params.sortBy || 'createdAt';
    const sortOrder = params.sortOrder || 'desc';

    todos.sort((a, b) => {
      const aValue = a[sortField] || '';
      const bValue = b[sortField] || '';

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      }
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    });

    return todos;
  }

  findById(id: string): Todo | undefined {
    return db.getTodoById(id);
  }

  create(dto: CreateTodoDTO): Todo {
    const now = new Date().toISOString();
    const todo: Todo = {
      id: generateId(),
      title: dto.title,
      description: dto.description || '',
      dueDate: dto.dueDate || null,
      categoryId: dto.categoryId || null,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    return db.createTodo(todo);
  }

  update(id: string, dto: UpdateTodoDTO): Todo | undefined {
    return db.updateTodo(id, dto);
  }

  delete(id: string): boolean {
    return db.deleteTodo(id);
  }

  findByCategory(categoryId: string): Todo[] {
    return db.getTodosByCategory(categoryId);
  }
}

export const todoRepository = new TodoRepository();

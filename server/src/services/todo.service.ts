import { todoRepository } from '../database/todo.repository';
import { categoryRepository } from '../database/category.repository';
import { Todo, CreateTodoDTO, UpdateTodoDTO, TodoQueryParams } from '../models';
import { ApiError } from '../utils';

export class TodoService {
  async getAll(params: TodoQueryParams): Promise<Todo[]> {
    return todoRepository.findAll(params);
  }

  async getById(id: string): Promise<Todo> {
    const todo = todoRepository.findById(id);
    if (!todo) {
      throw new ApiError(404, 'TODO_NOT_FOUND', `Todo with id ${id} not found`);
    }
    return todo;
  }

  async create(dto: CreateTodoDTO): Promise<Todo> {
    // Validate category exists if provided
    if (dto.categoryId && !categoryRepository.exists(dto.categoryId)) {
      throw new ApiError(400, 'INVALID_CATEGORY', `Category with id ${dto.categoryId} not found`);
    }
    return todoRepository.create(dto);
  }

  async update(id: string, dto: UpdateTodoDTO): Promise<Todo> {
    // Ensure todo exists
    const existing = todoRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'TODO_NOT_FOUND', `Todo with id ${id} not found`);
    }

    // Validate category if being updated
    if (dto.categoryId !== undefined && dto.categoryId !== null) {
      if (!categoryRepository.exists(dto.categoryId)) {
        throw new ApiError(400, 'INVALID_CATEGORY', `Category with id ${dto.categoryId} not found`);
      }
    }

    const updated = todoRepository.update(id, dto);
    return updated!;
  }

  async delete(id: string): Promise<void> {
    const existing = todoRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'TODO_NOT_FOUND', `Todo with id ${id} not found`);
    }
    todoRepository.delete(id);
  }

  async toggleComplete(id: string): Promise<Todo> {
    const todo = await this.getById(id);
    return this.update(id, { completed: !todo.completed });
  }
}

export const todoService = new TodoService();

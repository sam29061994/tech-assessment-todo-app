import { categoryRepository } from '../database/category.repository';
import { todoRepository } from '../database/todo.repository';
import { Category, CreateCategoryDTO, UpdateCategoryDTO, Todo } from '../models';
import { ApiError } from '../utils';

export class CategoryService {
  async getAll(): Promise<Category[]> {
    return categoryRepository.findAll();
  }

  async getById(id: string): Promise<Category> {
    const category = categoryRepository.findById(id);
    if (!category) {
      throw new ApiError(404, 'CATEGORY_NOT_FOUND', `Category with id ${id} not found`);
    }
    return category;
  }

  async create(dto: CreateCategoryDTO): Promise<Category> {
    // Check for duplicate name
    const existing = categoryRepository.findAll().find(
      c => c.name.toLowerCase() === dto.name.toLowerCase()
    );
    if (existing) {
      throw new ApiError(409, 'CATEGORY_EXISTS', `Category with name "${dto.name}" already exists`);
    }
    return categoryRepository.create(dto);
  }

  async update(id: string, dto: UpdateCategoryDTO): Promise<Category> {
    const existing = categoryRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'CATEGORY_NOT_FOUND', `Category with id ${id} not found`);
    }

    // Check for duplicate name if name is being updated
    if (dto.name) {
      const duplicate = categoryRepository.findAll().find(
        c => c.name.toLowerCase() === dto.name!.toLowerCase() && c.id !== id
      );
      if (duplicate) {
        throw new ApiError(409, 'CATEGORY_EXISTS', `Category with name "${dto.name}" already exists`);
      }
    }

    const updated = categoryRepository.update(id, dto);
    return updated!;
  }

  async delete(id: string): Promise<void> {
    const existing = categoryRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'CATEGORY_NOT_FOUND', `Category with id ${id} not found`);
    }
    categoryRepository.delete(id);
  }

  async getTodosForCategory(id: string): Promise<{ category: Category; todos: Todo[] }> {
    const category = await this.getById(id);
    const todos = todoRepository.findByCategory(id);
    return { category, todos };
  }
}

export const categoryService = new CategoryService();

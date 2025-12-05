import { db } from './database';
import { Category, CreateCategoryDTO, UpdateCategoryDTO } from '../models';
import { generateId } from '../utils';

export class CategoryRepository {
  findAll(): Category[] {
    return db.getAllCategories();
  }

  findById(id: string): Category | undefined {
    return db.getCategoryById(id);
  }

  create(dto: CreateCategoryDTO): Category {
    const now = new Date().toISOString();
    const category: Category = {
      id: generateId(),
      name: dto.name,
      color: dto.color,
      createdAt: now,
      updatedAt: now,
    };
    return db.createCategory(category);
  }

  update(id: string, dto: UpdateCategoryDTO): Category | undefined {
    return db.updateCategory(id, dto);
  }

  delete(id: string): boolean {
    return db.deleteCategory(id);
  }

  exists(id: string): boolean {
    return db.categoryExists(id);
  }
}

export const categoryRepository = new CategoryRepository();

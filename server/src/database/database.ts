import { Todo, Category } from '../models';

class InMemoryDatabase {
  private todos: Map<string, Todo> = new Map();
  private categories: Map<string, Category> = new Map();

  private static instance: InMemoryDatabase;

  private constructor() {}

  public static getInstance(): InMemoryDatabase {
    if (!InMemoryDatabase.instance) {
      InMemoryDatabase.instance = new InMemoryDatabase();
    }
    return InMemoryDatabase.instance;
  }

  // Todo operations
  getAllTodos(): Todo[] {
    return Array.from(this.todos.values());
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.get(id);
  }

  createTodo(todo: Todo): Todo {
    this.todos.set(todo.id, todo);
    return todo;
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | undefined {
    const existing = this.todos.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.todos.set(id, updated);
    return updated;
  }

  deleteTodo(id: string): boolean {
    return this.todos.delete(id);
  }

  getTodosByCategory(categoryId: string): Todo[] {
    return this.getAllTodos().filter(todo => todo.categoryId === categoryId);
  }

  // Category operations
  getAllCategories(): Category[] {
    return Array.from(this.categories.values());
  }

  getCategoryById(id: string): Category | undefined {
    return this.categories.get(id);
  }

  createCategory(category: Category): Category {
    this.categories.set(category.id, category);
    return category;
  }

  updateCategory(id: string, updates: Partial<Category>): Category | undefined {
    const existing = this.categories.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.categories.set(id, updated);
    return updated;
  }

  deleteCategory(id: string): boolean {
    // Unassign todos from this category before deletion
    this.getAllTodos()
      .filter(todo => todo.categoryId === id)
      .forEach(todo => {
        this.updateTodo(todo.id, { categoryId: null });
      });
    return this.categories.delete(id);
  }

  categoryExists(id: string): boolean {
    return this.categories.has(id);
  }

  // For testing - reset database
  reset(): void {
    this.todos.clear();
    this.categories.clear();
  }
}

export const db = InMemoryDatabase.getInstance();

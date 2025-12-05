import { z } from 'zod';

export const createTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title must be 200 characters or less')
    .trim(),
  description: z
    .string()
    .max(2000, 'Description must be 2000 characters or less')
    .optional()
    .default(''),
  dueDate: z
    .string()
    .datetime({ message: 'Invalid date format. Use ISO 8601 format.' })
    .nullable()
    .optional(),
  categoryId: z
    .string()
    .uuid('Invalid category ID format')
    .nullable()
    .optional(),
});

export const updateTodoSchema = z.object({
  title: z
    .string()
    .min(1, 'Title cannot be empty')
    .max(200, 'Title must be 200 characters or less')
    .trim()
    .optional(),
  description: z
    .string()
    .max(2000, 'Description must be 2000 characters or less')
    .optional(),
  dueDate: z
    .string()
    .datetime({ message: 'Invalid date format. Use ISO 8601 format.' })
    .nullable()
    .optional(),
  categoryId: z
    .string()
    .uuid('Invalid category ID format')
    .nullable()
    .optional(),
  completed: z.boolean().optional(),
});

export const todoQuerySchema = z.object({
  completed: z.enum(['all', 'active', 'completed']).optional(),
  categoryId: z.string().uuid().optional(),
  sortBy: z.enum(['dueDate', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type TodoQueryInput = z.infer<typeof todoQuerySchema>;

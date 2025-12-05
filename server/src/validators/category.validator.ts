import { z } from 'zod';

const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

export const createCategorySchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(50, 'Name must be 50 characters or less')
    .trim(),
  color: z
    .string()
    .regex(hexColorRegex, 'Color must be a valid hex color (e.g., #FF5733)'),
});

export const updateCategorySchema = z.object({
  name: z
    .string()
    .min(1, 'Name cannot be empty')
    .max(50, 'Name must be 50 characters or less')
    .trim()
    .optional(),
  color: z
    .string()
    .regex(hexColorRegex, 'Color must be a valid hex color (e.g., #FF5733)')
    .optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

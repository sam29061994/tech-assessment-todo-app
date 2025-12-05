import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ApiError } from '../utils';

type ValidationSource = 'body' | 'query' | 'params';

export const validate = (schema: ZodSchema, source: ValidationSource = 'body') => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const dataToValidate = req[source];
      const parsed = schema.parse(dataToValidate);

      // Replace with parsed (and transformed) data
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (req as any)[source] = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const details = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        next(new ApiError(400, 'VALIDATION_ERROR', 'Invalid request data', details));
      } else {
        next(error);
      }
    }
  };
};

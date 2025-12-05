import { Request, Response, NextFunction } from 'express';
import { todoService } from '../services/todo.service';
import { TodoQueryParams } from '../models';

export class TodoController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params: TodoQueryParams = {
        completed: req.query.completed as TodoQueryParams['completed'],
        categoryId: req.query.categoryId as string,
        sortBy: req.query.sortBy as TodoQueryParams['sortBy'],
        sortOrder: req.query.sortOrder as TodoQueryParams['sortOrder'],
      };

      const todos = await todoService.getAll(params);
      res.json({ success: true, data: todos });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const todo = await todoService.getById(req.params.id);
      res.json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const todo = await todoService.create(req.body);
      res.status(201).json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const todo = await todoService.update(req.params.id, req.body);
      res.json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await todoService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async toggleComplete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const todo = await todoService.toggleComplete(req.params.id);
      res.json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  }
}

export const todoController = new TodoController();

import { Router, Request, Response } from 'express';
import todoRoutes from './todo.routes';
import categoryRoutes from './category.routes';

const router: Router = Router();

router.use('/todos', todoRoutes);
router.use('/categories', categoryRoutes);

// Health check endpoint
router.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;

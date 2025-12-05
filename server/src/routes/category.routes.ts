import { Router } from 'express';
import { categoryController } from '../controllers/category.controller';
import { validate } from '../middleware/validation';
import { createCategorySchema, updateCategorySchema } from '../validators/category.validator';

const router: Router = Router();

router.get('/', categoryController.getAll.bind(categoryController));
router.get('/:id', categoryController.getById.bind(categoryController));
router.get('/:id/todos', categoryController.getTodos.bind(categoryController));
router.post('/', validate(createCategorySchema), categoryController.create.bind(categoryController));
router.put('/:id', validate(updateCategorySchema), categoryController.update.bind(categoryController));
router.patch('/:id', validate(updateCategorySchema), categoryController.update.bind(categoryController));
router.delete('/:id', categoryController.delete.bind(categoryController));

export default router;

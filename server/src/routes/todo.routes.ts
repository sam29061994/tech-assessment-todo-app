import { Router } from 'express';
import { todoController } from '../controllers/todo.controller';
import { validate } from '../middleware/validation';
import { createTodoSchema, updateTodoSchema, todoQuerySchema } from '../validators/todo.validator';

const router: Router = Router();

router.get('/', validate(todoQuerySchema, 'query'), todoController.getAll.bind(todoController));
router.get('/:id', todoController.getById.bind(todoController));
router.post('/', validate(createTodoSchema), todoController.create.bind(todoController));
router.put('/:id', validate(updateTodoSchema), todoController.update.bind(todoController));
router.patch('/:id', validate(updateTodoSchema), todoController.update.bind(todoController));
router.delete('/:id', todoController.delete.bind(todoController));
router.patch('/:id/toggle', todoController.toggleComplete.bind(todoController));

export default router;

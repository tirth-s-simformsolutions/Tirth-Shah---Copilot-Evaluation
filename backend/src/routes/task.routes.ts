/**
 * Task route module
 */

import { Router } from 'express';
import * as taskController from '../controllers/task.controller';

const router = Router();

// User Story 1: Create and View Tasks
router.post('/', taskController.createTask);
router.get('/', taskController.listTasks);
router.get('/:taskId', taskController.getTaskById);

// User Story 2: Update Task State (will be implemented in Phase 4)
router.put('/:taskId', taskController.updateTask);

// User Story 3: Delete Tasks (will be implemented in Phase 5)
router.delete('/:taskId', taskController.deleteTask);

export default router;

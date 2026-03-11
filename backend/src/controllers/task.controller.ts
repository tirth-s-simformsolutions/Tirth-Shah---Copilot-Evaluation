/**
 * Task controller
 */

import { Request, Response, NextFunction } from 'express';
import { CreateTaskInput, UpdateTaskInput } from '../models/task.model';
import { taskStore } from '../models/task.store';
import { validateCreateTaskInput, validateUpdateTaskInput } from '../models/task.validation';
import { NotFoundError, ValidationError } from '../models/error.model';

/**
 * Create a new task
 */
export async function createTask(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const input = validateCreateTaskInput(req.body);
    const task = taskStore.create(input);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * List all tasks
 */
export async function listTasks(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const tasks = taskStore.getAllSortedByDueDate();
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
}

/**
 * Get task by id
 */
export async function getTaskById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { taskId } = req.params;
    const task = taskStore.getById(taskId);
    
    if (!task) {
      throw new NotFoundError('Task not found');
    }
    
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Update task by id
 */
export async function updateTask(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { taskId } = req.params;
    
    // Check if task exists first
    const existingTask = taskStore.getById(taskId);
    if (!existingTask) {
      throw new NotFoundError('Task not found');
    }
    
    // Guard: tasks marked as done cannot be edited
    if (existingTask.completed) {
      throw new ValidationError(
        'Cannot update a task that is marked as completed',
        'TASK_ALREADY_COMPLETED'
      );
    }
    
    const input = validateUpdateTaskInput(req.body);
    const updatedTask = taskStore.update(taskId, input);
    
    if (!updatedTask) {
      throw new NotFoundError('Task not found');
    }
    
    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete task by id
 */
export async function deleteTask(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { taskId } = req.params;
    const deleted = taskStore.delete(taskId);
    
    if (!deleted) {
      throw new NotFoundError('Task not found');
    }
    
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

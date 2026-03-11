/**
 * In-memory task repository/store
 */

import { Task, CreateTaskInput, UpdateTaskInput } from './task.model';
import { NotFoundError } from './error.model';

class TaskStore {
  private tasks: Map<string, Task> = new Map();
  private idCounter: number = 0;

  /**
   * Generate unique task ID
   */
  private generateId(): string {
    return `task-${++this.idCounter}-${Date.now()}`;
  }

  /**
   * Create a new task
   */
  create(input: CreateTaskInput): Task {
    const now = new Date().toISOString();
    const task: Task = {
      id: this.generateId(),
      title: input.title,
      completed: input.completed ?? false,
      createdAt: now,
      updatedAt: now,
      ...(input.dueDate && { dueDate: input.dueDate }),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Get all tasks
   */
  getAll(): Task[] {
    return Array.from(this.tasks.values());
  }

  /**
   * Get all tasks sorted by due date (earliest first, null last)
   */
  getAllSortedByDueDate(): Task[] {
    const tasks = this.getAll();
    return tasks.sort((a, b) => {
      // Tasks without due date go to the end
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      
      // Compare due dates
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });
  }

  /**
   * Get task by ID
   */
  getById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  /**
   * Update task by ID
   * Returns updated task or undefined if not found
   */
  update(id: string, input: UpdateTaskInput): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) {
      return undefined;
    }

    const updatedTask: Task = {
      ...task,
      ...(input.title !== undefined && { title: input.title }),
      ...(input.completed !== undefined && { completed: input.completed }),
      ...(input.dueDate !== undefined && { dueDate: input.dueDate }),
      updatedAt: new Date().toISOString(),
    };

    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  /**
   * Delete task by ID
   * Returns true if deleted, false if not found
   */
  delete(id: string): boolean {
    return this.tasks.delete(id);
  }

  /**
   * Clear all tasks (for testing)
   */
  clear(): void {
    this.tasks.clear();
    this.idCounter = 0;
  }
}

// Export singleton instance
export const taskStore = new TaskStore();

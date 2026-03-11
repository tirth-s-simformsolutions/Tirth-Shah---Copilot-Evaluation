/**
 * Task domain model interfaces
 */

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  dueDate?: string | null;
}

export interface CreateTaskInput {
  title: string;
  completed?: boolean;
  dueDate?: string;
}

export interface UpdateTaskInput {
  title?: string;
  completed?: boolean;
  dueDate?: string | null;
}

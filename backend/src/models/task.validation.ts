/**
 * Input validation helpers for create/update tasks
 */

import { CreateTaskInput, UpdateTaskInput } from './task.model';
import { ValidationError } from './error.model';

// Validation constraints
const TITLE_MIN_LENGTH = 1;
const TITLE_MAX_LENGTH = 200;

/**
 * Validate and sanitize title
 */
function validateTitle(title: any, fieldName: string = 'title'): string {
  if (typeof title !== 'string') {
    throw new ValidationError(
      `${fieldName} must be a string`,
      'INVALID_TYPE'
    );
  }

  const trimmedTitle = title.trim();
  
  if (trimmedTitle.length < TITLE_MIN_LENGTH) {
    throw new ValidationError(
      `${fieldName} cannot be empty`,
      'TITLE_EMPTY'
    );
  }

  if (trimmedTitle.length > TITLE_MAX_LENGTH) {
    throw new ValidationError(
      `${fieldName} must not exceed ${TITLE_MAX_LENGTH} characters (current length: ${trimmedTitle.length})`,
      'TITLE_TOO_LONG'
    );
  }

  return trimmedTitle;
}

/**
 * Validate due date (ISO-8601 format)
 */
function validateDueDate(dueDate: any): string {
  if (typeof dueDate !== 'string') {
    throw new ValidationError(
      'dueDate must be a string in ISO-8601 format',
      'INVALID_DUE_DATE_TYPE'
    );
  }

  const date = new Date(dueDate);
  if (isNaN(date.getTime())) {
    throw new ValidationError(
      'dueDate must be a valid ISO-8601 date string',
      'INVALID_DUE_DATE_FORMAT'
    );
  }

  // Return normalized ISO string
  return date.toISOString();
}

/**
 * Validate create task input
 */
export function validateCreateTaskInput(input: any): CreateTaskInput {
  // Check if input is provided
  if (!input || typeof input !== 'object') {
    throw new ValidationError(
      'Request body must be a valid JSON object',
      'INVALID_BODY'
    );
  }

  // Validate title (required)
  if (!input.title) {
    throw new ValidationError(
      'title is required',
      'TITLE_REQUIRED'
    );
  }

  const validatedTitle = validateTitle(input.title, 'title');

  // Validate completed (optional)
  if (input.completed !== undefined && typeof input.completed !== 'boolean') {
    throw new ValidationError(
      'completed must be a boolean',
      'INVALID_COMPLETED_TYPE'
    );
  }

  // Validate dueDate (optional)
  const result: CreateTaskInput = {
    title: validatedTitle,
    ...(input.completed !== undefined && { completed: input.completed }),
  };

  if (input.dueDate !== undefined && input.dueDate !== null) {
    result.dueDate = validateDueDate(input.dueDate);
  }

  return result;
}

/**
 * Validate update task input
 */
export function validateUpdateTaskInput(input: any): UpdateTaskInput {
  // Check if input is provided
  if (!input || typeof input !== 'object') {
    throw new ValidationError(
      'Request body must be a valid JSON object',
      'INVALID_BODY'
    );
  }

  const updates: UpdateTaskInput = {};
  let hasValidField = false;

  // Validate title (optional)
  if (input.title !== undefined) {
    updates.title = validateTitle(input.title, 'title');
    hasValidField = true;
  }

  // Validate completed (optional)
  if (input.completed !== undefined) {
    if (typeof input.completed !== 'boolean') {
      throw new ValidationError(
        'completed must be a boolean',
        'INVALID_COMPLETED_TYPE'
      );
    }
    updates.completed = input.completed;
    hasValidField = true;
  }

  // Validate dueDate (optional)
  if (input.dueDate !== undefined) {
    if (input.dueDate === null) {
      // Allow null to clear due date
      updates.dueDate = null;
    } else {
      updates.dueDate = validateDueDate(input.dueDate);
    }
    hasValidField = true;
  }

  // Ensure at least one field is provided
  if (!hasValidField) {
    throw new ValidationError(
      'At least one field (title, completed, or dueDate) must be provided',
      'NO_FIELDS_PROVIDED'
    );
  }

  return updates;
}

import { Request, Response, NextFunction } from 'express';
import { ApiError, createErrorResponse } from '../models/error.model';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Handle ApiError instances (ValidationError, NotFoundError, etc.)
  if (err instanceof ApiError) {
    console.error(`[Error] ${err.statusCode}: ${err.message}`);
    res.status(err.statusCode).json(createErrorResponse(err.message, err.code));
    return;
  }

  // Handle unexpected errors
  console.error(`[Error] 500: ${err.message || 'Internal Server Error'}`, err);
  res.status(500).json(createErrorResponse('Internal Server Error', 'INTERNAL_ERROR'));
};

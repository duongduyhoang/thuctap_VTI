import type { ErrorRequestHandler, RequestHandler } from 'express';
import mongoose from 'mongoose';
import env from '../config/env.js';
import ApiError from '../utils/api-error.js';

interface MongoDuplicateError extends Error {
  code: number;
  keyValue?: Record<string, unknown>;
}

interface ErrorResponse {
  success: false;
  message: string;
  stack?: string;
}

const isMongoDuplicateError = (error: unknown): error is MongoDuplicateError =>
  error instanceof Error &&
  'code' in error &&
  (error as { code?: unknown }).code === 11000;

export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  let statusCode = error instanceof ApiError ? error.statusCode : 500;
  let message = error instanceof Error ? error.message : 'Internal server error';

  if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(', ');
  }

  if (isMongoDuplicateError(error)) {
    statusCode = 409;
    message = `${Object.keys(error.keyValue ?? {}).join(', ')} already exists`;
  }

  const response: ErrorResponse = { success: false, message };
  if (env.nodeEnv === 'development' && error instanceof Error) {
    response.stack = error.stack;
  }

  res.status(statusCode).json(response);
};

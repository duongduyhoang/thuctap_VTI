import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { userRoles } from '../models/user.model.js';
import ApiError from '../utils/api-error.js';

const allowedFields: ReadonlySet<string> = new Set([
  'name',
  'email',
  'role',
  'isActive',
]);
const allowedRoles: readonly string[] = userRoles;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateObjectId = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return next(new ApiError(400, 'Invalid user ID'));
  }
  return next();
};

export const validateUser = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const isCreating = req.method === 'POST';
  const unknownFields = Object.keys(req.body).filter(
    (field) => !allowedFields.has(field),
  );

  if (unknownFields.length) {
    return next(new ApiError(400, `Unknown fields: ${unknownFields.join(', ')}`));
  }

  if (isCreating && (!req.body.name || !req.body.email)) {
    return next(new ApiError(400, 'Name and email are required'));
  }

  if ('name' in req.body) {
    if (typeof req.body.name !== 'string' || req.body.name.trim().length < 2) {
      return next(new ApiError(400, 'Name must contain at least 2 characters'));
    }
    req.body.name = req.body.name.trim();
  }

  if ('email' in req.body) {
    if (typeof req.body.email !== 'string' || !emailPattern.test(req.body.email)) {
      return next(new ApiError(400, 'Email is invalid'));
    }
    req.body.email = req.body.email.trim().toLowerCase();
  }

  if ('role' in req.body && !allowedRoles.includes(req.body.role)) {
    return next(new ApiError(400, `Role must be one of: ${allowedRoles.join(', ')}`));
  }

  if ('isActive' in req.body && typeof req.body.isActive !== 'boolean') {
    return next(new ApiError(400, 'isActive must be a boolean'));
  }

  return next();
};

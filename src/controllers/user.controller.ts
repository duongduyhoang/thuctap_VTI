import type { Request, Response } from 'express';
import type {
  CreateUserInput,
  UpdateUserInput,
} from '../models/user.model.js';
import * as userService from '../services/user.service.js';
import asyncHandler from '../utils/async-handler.js';

const getUserId = (req: Request): string => {
  const id = req.params.id;
  return Array.isArray(id) ? (id[0] ?? '') : id;
};

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const result = await userService.getUsers(req.query);
  res.status(200).json({ success: true, data: result.users, pagination: result.pagination });
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.getUserById(getUserId(req));
  res.status(200).json({ success: true, data: user });
});

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body as CreateUserInput);
  res.status(201).json({ success: true, message: 'User created', data: user });
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.updateUser(
    getUserId(req),
    req.body as UpdateUserInput,
  );
  res.status(200).json({ success: true, message: 'User updated', data: user });
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await userService.deleteUser(getUserId(req));
  res.status(200).json({ success: true, message: 'User deleted' });
});

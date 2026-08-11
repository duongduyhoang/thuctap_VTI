import type { QueryFilter } from 'mongoose';
import User, {
  type CreateUserInput,
  type IUser,
  type UpdateUserInput,
} from '../models/user.model.js';
import ApiError from '../utils/api-error.js';

export interface UserQuery {
  page?: unknown;
  limit?: unknown;
  search?: unknown;
  role?: unknown;
}

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;

const parsePagination = (query: UserQuery) => {
  const page = Math.max(Number.parseInt(asString(query.page) ?? '', 10) || 1, 1);
  const limit = Math.min(
    Math.max(Number.parseInt(asString(query.limit) ?? '', 10) || 10, 1),
    100,
  );

  return { page, limit, skip: (page - 1) * limit };
};

export const getUsers = async (query: UserQuery) => {
  const { page, limit, skip } = parsePagination(query);
  const filter: QueryFilter<IUser> = {};
  const search = asString(query.search);
  const role = asString(query.role);

  if (search) {
    const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: safeSearch, $options: 'i' } },
      { email: { $regex: safeSearch, $options: 'i' } },
    ];
  }

  if (role) filter.role = role as IUser['role'];

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getUserById = async (id: string) => {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const createUser = async (payload: CreateUserInput) => {
  const existingUser = await User.findOne({ email: payload.email });
  if (existingUser) throw new ApiError(409, 'Email already exists');
  return User.create(payload);
};

export const updateUser = async (id: string, payload: UpdateUserInput) => {
  if (payload.email) {
    const existingUser = await User.findOne({
      email: payload.email,
      _id: { $ne: id },
    });
    if (existingUser) throw new ApiError(409, 'Email already exists');
  }

  const user = await User.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const deleteUser = async (id: string): Promise<void> => {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new ApiError(404, 'User not found');
};

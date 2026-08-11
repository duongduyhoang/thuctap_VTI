import mongoose from 'mongoose';

export const userRoles = ['student', 'mentor', 'admin'] as const;

export type UserRole = (typeof userRoles)[number];

export interface IUser {
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateUserInput = Pick<IUser, 'name' | 'email'> &
  Partial<Pick<IUser, 'role' | 'isActive'>>;

export type UpdateUserInput = Partial<CreateUserInput>;

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must contain at least 2 characters'],
      maxlength: [100, 'Name must not exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email is invalid'],
    },
    role: {
      type: String,
      enum: userRoles,
      default: 'student',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_document, returnedObject) => {
        const object = returnedObject as unknown as Record<string, unknown>;
        object.id = String(object._id);
        delete object._id;
      },
    },
  },
);

const User = mongoose.model<IUser>('User', userSchema);

export default User;

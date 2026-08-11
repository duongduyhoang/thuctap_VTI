import mongoose from 'mongoose';
import env from './env.js';

export const connectDatabase = async (): Promise<void> => {
  await mongoose.connect(env.mongoUri);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.connection.close();
};

import dotenv from 'dotenv';

dotenv.config();

interface Environment {
  nodeEnv: string;
  port: number;
  mongoUri: string;
  clientUrl: string;
}

const env: Environment = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri:
    process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/internship_db',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

export default env;

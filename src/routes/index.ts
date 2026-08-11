import { Router, type Request, type Response } from 'express';
import userRoutes from './user.route.js';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

router.use('/users', userRoutes);

export default router;

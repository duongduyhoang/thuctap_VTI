import { Router } from 'express';
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from '../controllers/user.controller.js';
import { validateObjectId, validateUser } from '../middlewares/validation.middleware.js';

const router = Router();

router.route('/').get(getUsers).post(validateUser, createUser);
router
  .route('/:id')
  .get(validateObjectId, getUserById)
  .patch(validateObjectId, validateUser, updateUser)
  .delete(validateObjectId, deleteUser);

export default router;

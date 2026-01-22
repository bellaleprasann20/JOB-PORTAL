import express from 'express';
import {
  getAllUsers,
  getUserById,
  deleteUser,
  updateUserRole,
  getDashboardStats,
} from '../controllers/adminController.js';
import protect from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

// All routes require admin role
router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getDashboardStats);
router.route('/users')
  .get(getAllUsers);

router.route('/users/:id')
  .get(getUserById)
  .delete(deleteUser);

router.put('/users/:id/role', updateUserRole);

export default router;
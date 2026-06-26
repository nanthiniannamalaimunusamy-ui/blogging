import { Router } from 'express';
import { protect, authorizeRoles } from '../middleware/auth.js';
import { getDashboardStats } from '../controllers/adminController.js';

const router = Router();

router.get('/dashboard', protect, authorizeRoles('admin'), getDashboardStats);

export default router;

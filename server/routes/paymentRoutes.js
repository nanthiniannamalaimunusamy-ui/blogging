import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { createCheckoutSession } from '../controllers/paymentController.js';

const router = Router();

router.post('/checkout', protect, createCheckoutSession);

export default router;

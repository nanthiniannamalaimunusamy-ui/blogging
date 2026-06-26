import { Router } from 'express';
import { protect, authorizeRoles } from '../middleware/auth.js';
import { generateIdeas, generateSeo } from '../controllers/aiController.js';

const router = Router();

router.post('/ideas', protect, authorizeRoles('admin', 'author'), generateIdeas);
router.post('/seo', protect, authorizeRoles('admin', 'author'), generateSeo);

export default router;

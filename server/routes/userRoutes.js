import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { getPublicProfile, followToggle, bookmarks } from '../controllers/userController.js';

const router = Router();

router.get('/bookmarks', protect, bookmarks);
router.get('/:id', getPublicProfile);
router.post('/:id/follow', protect, followToggle);

export default router;

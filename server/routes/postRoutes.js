import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import {
  createPost,
  getPosts,
  getPostBySlug,
  updatePost,
  deletePost,
  toggleLike,
  toggleBookmark,
  addComment,
  deleteComment,
  getMyPosts,
  getAnalytics
} from '../controllers/postController.js';

const router = Router();

router.get('/', optionalAuth, getPosts);
router.get('/mine/analytics', protect, getAnalytics);
router.get('/mine', protect, getMyPosts);
router.get('/:slug', optionalAuth, getPostBySlug);
router.post('/', protect, upload.single('coverImage'), createPost);
router.patch('/:id', protect, upload.single('coverImage'), updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, toggleLike);
router.post('/:id/bookmark', protect, toggleBookmark);
router.post('/:id/comments', protect, addComment);
router.delete('/:id/comments/:commentId', protect, deleteComment);

export default router;

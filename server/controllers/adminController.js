import User from '../models/User.js';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import catchAsync from '../utils/catchAsync.js';

export const getDashboardStats = catchAsync(async (_, res) => {
  const [users, posts, comments, authors, readers, admins] = await Promise.all([
    User.countDocuments(),
    Post.countDocuments(),
    Comment.countDocuments(),
    User.countDocuments({ role: 'author' }),
    User.countDocuments({ role: 'reader' }),
    User.countDocuments({ role: 'admin' })
  ]);

  const recentPosts = await Post.find().sort('-createdAt').limit(5).populate('author', 'name avatar');
  const recentUsers = await User.find().sort('-createdAt').limit(5).select('name email role avatar createdAt');

  res.status(200).json({
    status: 'success',
    data: {
      stats: { users, posts, comments, authors, readers, admins },
      recentPosts,
      recentUsers
    }
  });
});

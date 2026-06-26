import User from '../models/User.js';
import Post from '../models/Post.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import { createNotification } from '../services/notificationService.js';

const publicUser = user => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  bio: user.bio,
  avatar: user.avatar,
  website: user.website,
  socialLinks: user.socialLinks,
  followers: user.followers,
  following: user.following,
  bookmarks: user.bookmarks,
  premium: user.premium
});

export const getPublicProfile = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id).populate('followers following bookmarks');
  if (!user) return next(new AppError('User not found', 404));

  const posts = await Post.find({ author: user._id, status: 'published' }).sort('-publishedAt').limit(12).populate('author', 'name avatar');

  res.status(200).json({ status: 'success', data: { user: publicUser(user), posts } });
});

export const followToggle = catchAsync(async (req, res, next) => {
  const targetUser = await User.findById(req.params.id);
  if (!targetUser) return next(new AppError('User not found', 404));
  if (targetUser._id.toString() === req.user._id.toString()) {
    return next(new AppError('You cannot follow yourself', 400));
  }

  const isFollowing = req.user.following.some(id => id.toString() === targetUser._id.toString());
  if (isFollowing) {
    req.user.following = req.user.following.filter(id => id.toString() !== targetUser._id.toString());
    targetUser.followers = targetUser.followers.filter(id => id.toString() !== req.user._id.toString());
  } else {
    req.user.following.push(targetUser._id);
    targetUser.followers.push(req.user._id);
    await createNotification({
      user: targetUser._id,
      type: 'follow',
      title: 'New follower',
      message: `${req.user.name} started following you`,
      link: `/profile/${req.user._id}`
    });
  }

  await req.user.save();
  await targetUser.save();

  res.status(200).json({ status: 'success', data: { following: !isFollowing } });
});

export const bookmarks = catchAsync(async (req, res) => {
  const user = await User.findById(req.user._id).populate({ path: 'bookmarks', populate: { path: 'author', select: 'name avatar' } });
  res.status(200).json({ status: 'success', data: { bookmarks: user.bookmarks } });
});

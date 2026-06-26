import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import { createNotification } from '../services/notificationService.js';
import { uploadBuffer } from '../config/cloudinary.js';

const parseList = value => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
};

export const createPost = catchAsync(async (req, res, next) => {
  if (!['admin', 'author'].includes(req.user.role)) {
    return next(new AppError('Only authors and admins can create posts', 403));
  }

  const { title, excerpt, content, status, seoTitle, seoDescription, premium } = req.body;
  if (!title || !excerpt || !content) return next(new AppError('Title, excerpt, and content are required', 400));

  let coverImage = req.body.coverImage || '';
  if (req.file?.buffer) {
    const uploaded = await uploadBuffer(req.file.buffer);
    coverImage = uploaded.secure_url;
  }

  const post = await Post.create({
    title,
    excerpt,
    content,
    coverImage,
    author: req.user._id,
    categories: parseList(req.body.categories),
    tags: parseList(req.body.tags),
    status: status === 'draft' ? 'draft' : 'published',
    seoTitle: seoTitle || title,
    seoDescription: seoDescription || excerpt,
    premium: premium === 'true' || premium === true
  });

  res.status(201).json({ status: 'success', data: { post } });
});

export const getPosts = catchAsync(async (req, res) => {
  const { q, category, tag, author, premium, status = 'published', page = 1, limit = 12 } = req.query;
  const query = { status };

  if (q) query.$text = { $search: q };
  if (category) query.categories = category;
  if (tag) query.tags = tag;
  if (author) query.author = author;
  if (premium !== undefined) query.premium = premium === 'true';

  const skip = (Number(page) - 1) * Number(limit);
  const [posts, total] = await Promise.all([
    Post.find(query)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('author', 'name avatar role bio'),
    Post.countDocuments(query)
  ]);

  res.status(200).json({ status: 'success', results: posts.length, total, data: { posts } });
});

export const getPostBySlug = catchAsync(async (req, res, next) => {
  const post = await Post.findOneAndUpdate(
    { slug: req.params.slug, status: 'published' },
    { $inc: { views: 1 } },
    { new: true }
  ).populate('author', 'name avatar role bio website socialLinks followers following');

  if (!post) return next(new AppError('Post not found', 404));

  const comments = await Comment.find({ post: post._id }).sort('-createdAt').populate('author', 'name avatar role');
  res.status(200).json({ status: 'success', data: { post, comments } });
});

export const updatePost = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id);
  if (!post) return next(new AppError('Post not found', 404));
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to edit this post', 403));
  }

  const updates = {
    title: req.body.title,
    excerpt: req.body.excerpt,
    content: req.body.content,
    coverImage: req.body.coverImage,
    categories: req.body.categories ? parseList(req.body.categories) : undefined,
    tags: req.body.tags ? parseList(req.body.tags) : undefined,
    status: req.body.status,
    seoTitle: req.body.seoTitle,
    seoDescription: req.body.seoDescription,
    premium: req.body.premium === 'true' || req.body.premium === true
  };

  if (req.file?.buffer) {
    const uploaded = await uploadBuffer(req.file.buffer);
    updates.coverImage = uploaded.secure_url;
  }

  Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  res.status(200).json({ status: 'success', data: { post: updatedPost } });
});

export const deletePost = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id);
  if (!post) return next(new AppError('Post not found', 404));
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to delete this post', 403));
  }

  await Comment.deleteMany({ post: post._id });
  await Post.findByIdAndDelete(post._id);
  res.status(204).json({ status: 'success', data: null });
});

export const toggleLike = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id).populate('author', 'name');
  if (!post) return next(new AppError('Post not found', 404));

  const liked = post.likes.some(id => id.toString() === req.user._id.toString());
  if (liked) {
    post.likes = post.likes.filter(id => id.toString() !== req.user._id.toString());
  } else {
    post.likes.push(req.user._id);
    if (post.author._id.toString() !== req.user._id.toString()) {
      await createNotification({
        user: post.author._id,
        type: 'like',
        title: 'New like',
        message: `${req.user.name} liked your post "${post.title}"`,
        link: `/posts/${post.slug}`
      });
    }
  }

  await post.save();
  res.status(200).json({ status: 'success', data: { liked: !liked, likesCount: post.likes.length } });
});

export const toggleBookmark = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id);
  if (!post) return next(new AppError('Post not found', 404));

  const exists = req.user.bookmarks.some(id => id.toString() === post._id.toString());
  if (exists) {
    req.user.bookmarks = req.user.bookmarks.filter(id => id.toString() !== post._id.toString());
  } else {
    req.user.bookmarks.push(post._id);
  }

  await req.user.save();
  res.status(200).json({ status: 'success', data: { bookmarked: !exists } });
});

export const addComment = catchAsync(async (req, res, next) => {
  const post = await Post.findById(req.params.id).populate('author', 'name');
  if (!post) return next(new AppError('Post not found', 404));

  if (!req.body.content) return next(new AppError('Comment content is required', 400));
  const comment = await Comment.create({ post: post._id, author: req.user._id, content: req.body.content });
  post.commentsCount += 1;
  await post.save();

  if (post.author._id.toString() !== req.user._id.toString()) {
    await createNotification({
      user: post.author._id,
      type: 'comment',
      title: 'New comment',
      message: `${req.user.name} commented on your post "${post.title}"`,
      link: `/posts/${post.slug}`
    });
  }

  const populated = await Comment.findById(comment._id).populate('author', 'name avatar role');
  res.status(201).json({ status: 'success', data: { comment: populated } });
});

export const deleteComment = catchAsync(async (req, res, next) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment) return next(new AppError('Comment not found', 404));

  if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to delete this comment', 403));
  }

  await Comment.findByIdAndDelete(comment._id);
  await Post.findByIdAndUpdate(comment.post, { $inc: { commentsCount: -1 } });
  res.status(204).json({ status: 'success', data: null });
});

export const getMyPosts = catchAsync(async (req, res) => {
  const posts = await Post.find({ author: req.user._id }).sort('-createdAt');
  res.status(200).json({ status: 'success', data: { posts } });
});

export const getAnalytics = catchAsync(async (req, res) => {
  const posts = await Post.find({ author: req.user._id });
  const summary = posts.reduce(
    (acc, post) => {
      acc.views += post.views;
      acc.likes += post.likes.length;
      acc.comments += post.commentsCount;
      return acc;
    },
    { views: 0, likes: 0, comments: 0 }
  );

  res.status(200).json({ status: 'success', data: { summary, posts } });
});

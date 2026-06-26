import crypto from 'crypto';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import { signToken, attachTokenCookie } from '../utils/token.js';
import { sendEmail } from '../config/email.js';

const filterProfile = user => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  bio: user.bio,
  avatar: user.avatar,
  website: user.website,
  socialLinks: user.socialLinks,
  bookmarks: user.bookmarks,
  following: user.following,
  followers: user.followers,
  premium: user.premium,
  premiumUntil: user.premiumUntil
});

function createAndSendToken(user, res, statusCode = 200) {
  const token = signToken(user._id);
  attachTokenCookie(res, token);
  res.status(statusCode).json({ status: 'success', token, data: { user: filterProfile(user) } });
}

export const register = catchAsync(async (req, res, next) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return next(new AppError('Name, email, and password are required', 400));
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) return next(new AppError('Email already in use', 400));

  const user = await User.create({
    name,
    email,
    password,
    role: ['admin', 'author', 'reader'].includes(role) ? role : 'reader'
  });

  await sendEmail({
    to: user.email,
    subject: 'Welcome to AI Blogging Platform',
    html: `<p>Hi ${user.name}, welcome to the AI Blogging Platform.</p>`,
    text: `Hi ${user.name}, welcome to the AI Blogging Platform.`
  });

  createAndSendToken(user, res, 201);
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) return next(new AppError('Email and password are required', 400));

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.correctPassword(password))) {
    return next(new AppError('Incorrect email or password', 401));
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });
  createAndSendToken(user, res);
});

export const logout = catchAsync(async (_, res) => {
  res.cookie('token', 'loggedout', {
    httpOnly: true,
    expires: new Date(Date.now() + 10 * 1000)
  });
  res.status(200).json({ status: 'success' });
});

export const me = catchAsync(async (req, res) => {
  res.status(200).json({ status: 'success', data: { user: filterProfile(req.user) } });
});

export const updateProfile = catchAsync(async (req, res) => {
  const allowedFields = ['name', 'bio', 'avatar', 'website', 'socialLinks'];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  res.status(200).json({ status: 'success', data: { user: filterProfile(user) } });
});

export const forgotPassword = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return next(new AppError('No user found with that email', 404));

  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;
  await sendEmail({
    to: user.email,
    subject: 'Password reset',
    html: `<p>Reset your password here: <a href="${resetUrl}">${resetUrl}</a></p>`,
    text: `Reset your password here: ${resetUrl}`
  });

  res.status(200).json({ status: 'success', message: 'Password reset link sent to email' });
});

export const resetPassword = catchAsync(async (req, res, next) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() }
  });

  if (!user) return next(new AppError('Password reset token is invalid or has expired', 400));

  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  createAndSendToken(user, res);
});

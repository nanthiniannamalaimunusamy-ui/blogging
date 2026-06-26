import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import User from '../models/User.js';

const extractToken = req => {
  const headerToken = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.split(' ')[1]
    : null;
  return headerToken || req.cookies?.token || req.body?.token;
};

export const protect = catchAsync(async (req, _, next) => {
  const token = extractToken(req);
  if (!token) return next(new AppError('You are not logged in', 401));

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select('-passwordResetToken -passwordResetExpires');
  if (!user) return next(new AppError('The user belonging to this token no longer exists', 401));

  req.user = user;
  next();
});

export const authorizeRoles = (...roles) => (req, _, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new AppError('You do not have permission to perform this action', 403));
  }
  next();
};

export const optionalAuth = catchAsync(async (req, _, next) => {
  const token = extractToken(req);
  if (!token) return next();
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id);
  next();
});

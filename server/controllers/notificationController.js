import Notification from '../models/Notification.js';
import catchAsync from '../utils/catchAsync.js';

export const getNotifications = catchAsync(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort('-createdAt');
  res.status(200).json({ status: 'success', data: { notifications } });
});

export const markAsRead = catchAsync(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { read: true },
    { new: true }
  );
  res.status(200).json({ status: 'success', data: { notification } });
});

export const markAllAsRead = catchAsync(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
  res.status(200).json({ status: 'success' });
});

export const deleteNotification = catchAsync(async (req, res) => {
  await Notification.deleteOne({ _id: req.params.id, user: req.user._id });
  res.status(204).json({ status: 'success', data: null });
});

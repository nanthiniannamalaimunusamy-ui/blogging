import Notification from '../models/Notification.js';
import { emitToUser } from '../utils/socket.js';

export async function createNotification({ user, type, title, message, link = '', payload = {} }) {
  const notification = await Notification.create({ user, type, title, message, link, payload });
  emitToUser(user, 'notification', notification);
  return notification;
}

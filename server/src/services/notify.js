import { Notification } from '../models/Notification.js';
import { emitToUser } from '../config/socket.js';

export async function notify(userId, { title, body, type = 'info', meta = {} }) {
  const doc = await Notification.create({ user: userId, title, body, type, meta });
  emitToUser(String(userId), 'notification', doc);
  return doc;
}

import jwt from 'jsonwebtoken';
import { env } from './env.js';

let ioRef = null;

export function initSocket(io) {
  ioRef = io;
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.query?.token;
      if (!token) return next(new Error('Unauthorized'));
      const decoded = jwt.verify(token, env.jwtSecret);
      socket.user = decoded;
      next();
    } catch {
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    const { id, role } = socket.user;
    socket.join(`user:${id}`);
    if (role === 'technician') socket.join(`tech:${id}`);
    if (role === 'admin') socket.join('admins');

    socket.on('join-request', (requestId) => {
      if (requestId) socket.join(`request:${requestId}`);
    });
  });
}

export function getIo() {
  return ioRef;
}

export function emitToUser(userId, event, payload) {
  ioRef?.to(`user:${userId}`).emit(event, payload);
}

export function emitToRequest(requestId, event, payload) {
  ioRef?.to(`request:${requestId}`).emit(event, payload);
}

export function emitToTechnicians(event, payload) {
  ioRef?.emit(event, payload);
}

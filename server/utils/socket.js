import { Server } from 'socket.io';

let io;

export function initSocket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true
    }
  });

  io.on('connection', socket => {
    socket.on('join', userId => {
      if (userId) socket.join(userId);
    });
  });

  return io;
}

export function emitToUser(userId, event, payload) {
  if (io && userId) {
    io.to(userId.toString()).emit(event, payload);
  }
}

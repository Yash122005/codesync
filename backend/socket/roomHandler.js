import logger from '../utils/logger.js';

/**
 * In-memory room store.
 * Maps roomId → { users: Map<socketId, userData>, language, createdAt }
 *
 * For production, replace with Redis for multi-instance scaling.
 */
const rooms = new Map();

/**
 * Initialize socket event handlers for room management.
 * @param {import('socket.io').Server} io - Socket.IO server instance
 */
export function initRoomHandlers(io) {
  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id}`);

    // ── Join Room ──────────────────────────────────────────────
    socket.on('join-room', ({ roomId, username, color }) => {
      socket.join(roomId);

      if (!rooms.has(roomId)) {
        rooms.set(roomId, {
          users: new Map(),
          language: 'javascript',
          createdAt: Date.now(),
        });
        logger.success(`Room created: ${roomId}`);
      }

      const room = rooms.get(roomId);
      const userData = {
        id: socket.id,
        username: username || `User-${socket.id.slice(0, 4)}`,
        color: color || '#7C3AED',
        joinedAt: Date.now(),
      };
      room.users.set(socket.id, userData);

      // Notify others in the room
      socket.to(roomId).emit('user-joined', userData);

      // Send current room state to the joining user
      socket.emit('room-state', {
        roomId,
        language: room.language,
        users: Array.from(room.users.values()),
      });

      logger.info(`${userData.username} joined room ${roomId} (${room.users.size} users)`);
    });

    // ── Update Language ────────────────────────────────────────
    socket.on('update-language', ({ roomId, language }) => {
      const room = rooms.get(roomId);
      if (room) {
        room.language = language;
        socket.to(roomId).emit('language-changed', { language, changedBy: socket.id });
        logger.debug(`Language changed to ${language} in room ${roomId}`);
      }
    });

    // ── Leave Room ─────────────────────────────────────────────
    socket.on('leave-room', ({ roomId }) => {
      handleLeaveRoom(socket, roomId, io);
    });

    // ── Disconnect ─────────────────────────────────────────────
    socket.on('disconnect', () => {
      // Find and leave all rooms this socket was in
      for (const [roomId, room] of rooms.entries()) {
        if (room.users.has(socket.id)) {
          handleLeaveRoom(socket, roomId, io);
        }
      }
      logger.info(`Client disconnected: ${socket.id}`);
    });
  });
}

/**
 * Handle a user leaving a room.
 */
function handleLeaveRoom(socket, roomId, io) {
  const room = rooms.get(roomId);
  if (!room) return;

  const user = room.users.get(socket.id);
  room.users.delete(socket.id);
  socket.leave(roomId);

  if (user) {
    io.to(roomId).emit('user-left', { id: socket.id, username: user.username });
    logger.info(`${user.username} left room ${roomId} (${room.users.size} users)`);
  }

  // Clean up empty rooms after a delay
  if (room.users.size === 0) {
    setTimeout(() => {
      const currentRoom = rooms.get(roomId);
      if (currentRoom && currentRoom.users.size === 0) {
        rooms.delete(roomId);
        logger.debug(`Room ${roomId} cleaned up (empty)`);
      }
    }, 30000); // 30s grace period
  }
}

/**
 * Get room data by ID (used by REST controller).
 */
export function getRoom(roomId) {
  const room = rooms.get(roomId);
  if (!room) return null;
  return {
    roomId,
    language: room.language,
    users: Array.from(room.users.values()),
    userCount: room.users.size,
    createdAt: room.createdAt,
  };
}

/**
 * Get all active rooms (admin/debug).
 */
export function getAllRooms() {
  const result = [];
  for (const [roomId, room] of rooms.entries()) {
    result.push({
      roomId,
      userCount: room.users.size,
      language: room.language,
      createdAt: room.createdAt,
    });
  }
  return result;
}

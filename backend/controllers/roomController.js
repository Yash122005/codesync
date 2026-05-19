import { v4 as uuidv4 } from 'uuid';
import { getRoom, getAllRooms } from '../socket/roomHandler.js';
import logger from '../utils/logger.js';

/**
 * REST API controller for room operations.
 * Provides HTTP endpoints for room validation and creation.
 */

/** POST /api/rooms — Create a new room and return its ID */
export function createRoom(req, res) {
  const roomId = uuidv4();
  logger.info(`Room ID generated via API: ${roomId}`);
  res.json({ roomId, url: `/editor/${roomId}` });
}

/** GET /api/rooms/:id — Check if a room exists and get its data */
export function getRoomById(req, res) {
  const { id } = req.params;
  const room = getRoom(id);

  if (!room) {
    // Room doesn't exist yet — that's okay, it'll be created on first join
    return res.json({ exists: false, roomId: id });
  }

  res.json({ exists: true, ...room });
}

/** GET /api/rooms — List all active rooms (for debug/admin) */
export function listRooms(req, res) {
  const rooms = getAllRooms();
  res.json({ count: rooms.length, rooms });
}

/** GET /api/health — Health check endpoint */
export function healthCheck(req, res) {
  res.json({
    status: 'ok',
    service: 'codesync-backend',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
}

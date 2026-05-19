import { io } from 'socket.io-client';

/**
 * Socket.IO client singleton.
 * Connects to the backend server for room management events.
 * 
 * Note: Yjs sync uses a separate SocketIOProvider (y-socket.io)
 * which creates its own connection on the /yjs| namespace.
 * This socket is for room-level events (join, leave, language change).
 */

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

const socket = io(BACKEND_URL, {
  autoConnect: false, // Connect manually when entering a room
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  transports: ['websocket', 'polling'],
});

export default socket;

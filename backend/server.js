/**
 * CodeSync Backend Server
 * 
 * Express + Socket.IO + YSocketIO (Yjs CRDT synchronization)
 * 
 * Architecture:
 * ┌─────────────────────────────────────────────┐
 * │  Express HTTP Server                        │
 * │  ├── REST API (/api/rooms, /api/health)     │
 * │  └── Socket.IO Server                       │
 * │      ├── YSocketIO (Yjs doc sync)           │
 * │      └── Room Handler (presence/state)      │
 * └─────────────────────────────────────────────┘
 */

import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { YSocketIO } from 'y-socket.io/dist/server';

import config from './config/index.js';
import corsMiddleware from './middleware/corsMiddleware.js';
import rateLimitPlaceholder from './middleware/rateLimit.js';
import { initRoomHandlers } from './socket/roomHandler.js';
import {
  createRoom,
  getRoomById,
  listRooms,
  healthCheck,
} from './controllers/roomController.js';
import logger from './utils/logger.js';

// ── Express App ────────────────────────────────────────────────
const app = express();
app.use(corsMiddleware);
app.use(express.static('public')); // Serve static files (e.g., frontend build)
app.use(express.json());
app.use(rateLimitPlaceholder);

// ── REST API Routes ────────────────────────────────────────────
app.get('/api/health', healthCheck);
app.post('/api/rooms', createRoom);
app.get('/api/rooms', listRooms);
app.get('/api/rooms/:id', getRoomById);

// ── HTTP + Socket.IO Server ────────────────────────────────────
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: config.corsOrigin,
    methods: ['GET', 'POST'],
    credentials: true,
  },
  // Performance tuning
  pingTimeout: 60000,
  pingInterval: 25000,
  maxHttpBufferSize: 1e8, // 100MB — large docs
});

// ── YSocketIO — Yjs CRDT Synchronization ───────────────────────
// YSocketIO automatically handles:
// - Document sync via Socket.IO namespaces (pattern: /yjs|<roomName>)
// - Awareness protocol (cursors, selections, presence)
// - State vectors and update exchange
const ysocketio = new YSocketIO(io, {
  // Enable garbage collection for deleted content
  gcEnabled: true,
});

ysocketio.initialize();
logger.success('YSocketIO initialized — CRDT sync ready');

// ── Room Handlers (presence, language, room state) ─────────────
initRoomHandlers(io);

// ── Start Server ───────────────────────────────────────────────
httpServer.listen(config.port, () => {
  logger.success(`
  ╔═══════════════════════════════════════════════╗
  ║                                               ║
  ║   ⚡ CodeSync Backend Running                  ║
  ║                                               ║
  ║   Port:    ${String(config.port).padEnd(35)}║
  ║   Env:     ${String(config.nodeEnv).padEnd(35)}║
  ║   CORS:    ${String(config.corsOrigin).padEnd(35)}║
  ║   Yjs:     CRDT sync active                   ║
  ║   Socket:  WebSocket transport ready           ║
  ║                                               ║
  ╚═══════════════════════════════════════════════╝
  `);
});

// ── Graceful Shutdown ──────────────────────────────────────────
process.on('SIGTERM', () => {
  logger.info('SIGTERM received — shutting down gracefully...');
  httpServer.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received — shutting down...');
  httpServer.close(() => process.exit(0));
});

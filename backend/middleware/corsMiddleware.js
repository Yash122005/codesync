import cors from 'cors';
import config from '../config/index.js';

/**
 * CORS middleware configured for the frontend origin.
 * In production, restrict to your deployed frontend URL.
 */
const corsMiddleware = cors({
  origin: config.corsOrigin,
  methods: ['GET', 'POST'],
  credentials: true,
});

export default corsMiddleware;

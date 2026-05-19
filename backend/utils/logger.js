/**
 * Structured logger utility for CodeSync backend.
 * Provides consistent log formatting with timestamps and levels.
 */

const LEVELS = {
  info: '\x1b[36m[INFO]\x1b[0m',
  warn: '\x1b[33m[WARN]\x1b[0m',
  error: '\x1b[31m[ERROR]\x1b[0m',
  debug: '\x1b[35m[DEBUG]\x1b[0m',
  success: '\x1b[32m[OK]\x1b[0m',
};

function timestamp() {
  return new Date().toISOString();
}

const logger = {
  info: (msg, ...args) => console.log(`${timestamp()} ${LEVELS.info} ${msg}`, ...args),
  warn: (msg, ...args) => console.warn(`${timestamp()} ${LEVELS.warn} ${msg}`, ...args),
  error: (msg, ...args) => console.error(`${timestamp()} ${LEVELS.error} ${msg}`, ...args),
  debug: (msg, ...args) => {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`${timestamp()} ${LEVELS.debug} ${msg}`, ...args);
    }
  },
  success: (msg, ...args) => console.log(`${timestamp()} ${LEVELS.success} ${msg}`, ...args),
};

export default logger;

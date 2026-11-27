import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Central runtime configuration
export const config = {
  port: Number(process.env.PORT) || 4000,
  dbPath: process.env.DB_PATH || path.resolve(__dirname, '../../data/coy.db'),
  corsOrigin: process.env.CORS_ORIGIN || '*',
  currentUserId: 'demo-user',
};

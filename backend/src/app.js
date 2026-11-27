import express from 'express';
import cors from 'cors';
import { config } from './core/config.js';
import { AppError } from './core/errors.js';
import { ProfileRepository } from './repositories/profileRepository.js';
import { SwipeRepository } from './repositories/swipeRepository.js';
import { MatchRepository } from './repositories/matchRepository.js';
import { DiscoveryService } from './services/discoveryService.js';
import { createDiscoveryController } from './api/discoveryController.js';
import { createDiscoveryRouter } from './api/routes.js';

// Wire repositories, services, controllers, and Express middleware
export function createApp(db) {
  const app = express();
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json());

  const profileRepo = new ProfileRepository(db);
  const swipeRepo = new SwipeRepository(db);
  const matchRepo = new MatchRepository(db);
  const discoveryService = new DiscoveryService({ db, profileRepo, swipeRepo, matchRepo });
  const controller = createDiscoveryController(discoveryService);

  app.use('/', createDiscoveryRouter(controller));

  // Centralized error handler
  app.use((err, _req, res, _next) => {
    const status = err instanceof AppError ? err.statusCode : 500;
    const message = err instanceof AppError ? err.message : 'Internal server error';
    res.status(status).json({ error: message });
  });

  return app;
}

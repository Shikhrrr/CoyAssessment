import { Router } from 'express';

// Mount discovery API routes
export function createDiscoveryRouter(controller) {
  const router = Router();
  router.get('/health', (_req, res) => res.json({ status: 'ok' }));
  router.get('/feed', controller.getFeed);
  router.post('/swipe', controller.postSwipe);
  router.get('/matches', controller.getMatches);
  return router;
}

import { config } from '../core/config.js';
import { validateSwipeRequest } from '../schemas/discoverySchema.js';

export function createDiscoveryController(discoveryService) {
  return {
    // Handle GET /feed
    getFeed(_req, res) {
      const profiles = discoveryService.getFeed(config.currentUserId);
      res.json({ profiles });
    },

    // Handle POST /swipe
    postSwipe(req, res) {
      const { profileId, action } = validateSwipeRequest(req.body);
      const result = discoveryService.recordSwipe(config.currentUserId, profileId, action);
      res.status(201).json(result);
    },

    // Handle GET /matches
    getMatches(_req, res) {
      const matches = discoveryService.getMatches(config.currentUserId);
      res.json({ matches });
    },
  };
}

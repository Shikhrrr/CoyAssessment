import { ConflictError, NotFoundError, ValidationError } from '../core/errors.js';

const VALID_ACTIONS = new Set(['like', 'pass']);

export class DiscoveryService {
  constructor({ db, profileRepo, swipeRepo, matchRepo }) {
    this.db = db;
    this.profileRepo = profileRepo;
    this.swipeRepo = swipeRepo;
    this.matchRepo = matchRepo;
  }

  // Return unswiped profiles without any incoming-like metadata
  getFeed(userId) {
    return this.profileRepo.getUnswipedByUser(userId);
  }

  // Record a swipe and create a mutual match if both users liked each other
  recordSwipe(userId, profileId, action) {
    if (!profileId || typeof profileId !== 'string') {
      throw new ValidationError('profileId is required');
    }
    if (!VALID_ACTIONS.has(action)) {
      throw new ValidationError("action must be 'like' or 'pass'");
    }

    const profile = this.profileRepo.findById(profileId);
    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    if (this.swipeRepo.findByUserAndProfile(userId, profileId)) {
      throw new ConflictError('Profile already swiped');
    }

    const executeSwipe = this.db.transaction(() => {
      this.swipeRepo.create(userId, profileId, action);
      if (action === 'like' && this.profileRepo.hasLikedUser(profileId)) {
        this.matchRepo.create(userId, profileId);
        return { matched: true, profile };
      }
      return { matched: false };
    });

    return executeSwipe();
  }

  // Return all mutual matches for the user
  getMatches(userId) {
    return this.matchRepo.listByUser(userId);
  }
}

export class SwipeRepository {
  constructor(db) {
    this.db = db;
  }

  // Check if user already swiped on a profile
  findByUserAndProfile(userId, profileId) {
    return this.db
      .prepare(`SELECT id, user_id, profile_id, action, created_at FROM swipes WHERE user_id = ? AND profile_id = ?`)
      .get(userId, profileId);
  }

  // Persist a like or pass swipe
  create(userId, profileId, action) {
    this.db
      .prepare(`INSERT INTO swipes (user_id, profile_id, action) VALUES (?, ?, ?)`)
      .run(userId, profileId, action);
  }
}

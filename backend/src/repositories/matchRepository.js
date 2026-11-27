export class MatchRepository {
  constructor(db) {
    this.db = db;
  }

  // Record a mutual match
  create(userId, profileId) {
    this.db
      .prepare(`INSERT OR IGNORE INTO matches (user_id, profile_id) VALUES (?, ?)`)
      .run(userId, profileId);
  }

  // List all mutual matches with public profile details
  listByUser(userId) {
    const rows = this.db
      .prepare(
        `SELECT p.id, p.name, p.age, p.photo, p.bio, p.location, p.interests, m.matched_at
         FROM matches m
         JOIN profiles p ON p.id = m.profile_id
         WHERE m.user_id = ?
         ORDER BY m.matched_at DESC, m.id DESC`
      )
      .all(userId);
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      age: row.age,
      photo: row.photo,
      bio: row.bio,
      location: row.location,
      interests: JSON.parse(row.interests),
      matchedAt: row.matched_at,
    }));
  }
}

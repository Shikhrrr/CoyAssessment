// Serialize DB profile row to public API shape without exposing liked_user
function toPublicProfile(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    age: row.age,
    photo: row.photo,
    bio: row.bio,
    location: row.location,
    interests: JSON.parse(row.interests),
  };
}

export class ProfileRepository {
  constructor(db) {
    this.db = db;
  }

  // Return all profiles the user has not swiped on yet
  getUnswipedByUser(userId) {
    const rows = this.db
      .prepare(
        `SELECT p.id, p.name, p.age, p.photo, p.bio, p.location, p.interests
         FROM profiles p
         WHERE NOT EXISTS (
           SELECT 1 FROM swipes s WHERE s.user_id = ? AND s.profile_id = p.id
         )
         ORDER BY p.rowid ASC`
      )
      .all(userId);
    return rows.map(toPublicProfile);
  }

  // Find a single public profile by ID
  findById(profileId) {
    const row = this.db
      .prepare(
        `SELECT id, name, age, photo, bio, location, interests
         FROM profiles
         WHERE id = ?`
      )
      .get(profileId);
    return toPublicProfile(row);
  }

  // Check whether a profile has already liked the user (internal use only)
  hasLikedUser(profileId) {
    const row = this.db
      .prepare(`SELECT liked_user FROM profiles WHERE id = ?`)
      .get(profileId);
    return Boolean(row?.liked_user);
  }

  // Count total profiles for seeding check
  count() {
    const row = this.db.prepare(`SELECT COUNT(*) AS count FROM profiles`).get();
    return row.count;
  }

  // Bulk insert profiles inside a transaction
  insertMany(profiles) {
    const stmt = this.db.prepare(
      `INSERT OR IGNORE INTO profiles (id, name, age, photo, bio, location, interests, liked_user)
       VALUES (@id, @name, @age, @photo, @bio, @location, @interests, @likedUser)`
    );
    const insertAll = this.db.transaction((items) => {
      for (const item of items) {
        stmt.run({
          ...item,
          interests: JSON.stringify(item.interests),
          likedUser: item.likedUser ? 1 : 0,
        });
      }
    });
    insertAll(profiles);
  }
}

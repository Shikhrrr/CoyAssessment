import { ValidationError } from '../core/errors.js';

const VALID_SWIPE_ACTIONS = new Set(['like', 'pass']);

// Validate POST /swipe request payload
export function validateSwipeRequest(body) {
  const { profileId, action } = body ?? {};
  if (!profileId || typeof profileId !== 'string' || !profileId.trim()) {
    throw new ValidationError('profileId is required');
  }
  if (!VALID_SWIPE_ACTIONS.has(action)) {
    throw new ValidationError("action must be 'like' or 'pass'");
  }
  return { profileId: profileId.trim(), action };
}

// Serialize DB profile row to public DTO without exposing liked_user
export function toPublicProfile(row) {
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

// Serialize DB match join row to public match DTO
export function toMatchDto(row) {
  if (!row) return null;
  return {
    ...toPublicProfile(row),
    matchedAt: row.matched_at,
  };
}

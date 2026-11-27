const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options) {
  const res = await fetch(`${API_BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

// Fetch unswiped profiles for the Discover feed
export async function fetchFeed() {
  const data = await request('/feed');
  return data.profiles;
}

// Record a like or pass swipe and return match status
export async function sendSwipe(profileId, action) {
  return request('/swipe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profileId, action }),
  });
}

// Fetch all mutual matches
export async function fetchMatches() {
  const data = await request('/matches');
  return data.matches;
}

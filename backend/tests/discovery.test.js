import test from 'node:test';
import assert from 'node:assert/strict';
import { createDatabase } from '../src/core/db.js';
import { seedProfiles } from '../src/db/seed.js';
import { createApp } from '../src/app.js';

// Start an isolated test server with an in-memory SQLite DB
async function startTestServer() {
  const db = createDatabase(':memory:');
  seedProfiles(db);
  const app = createApp(db);
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  return { server, baseUrl, db };
}

test('GET /feed returns >= 30 profiles and never exposes likedUser', async () => {
  const { server, baseUrl, db } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/feed`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.profiles.length >= 30);
    for (const profile of body.profiles) {
      assert.equal('likedUser' in profile, false);
      assert.equal('liked_user' in profile, false);
    }
  } finally {
    server.close();
    db.close();
  }
});

test('POST /swipe records pass/like, prevents reappearance, and creates mutual match only when both like', async () => {
  const { server, baseUrl, db } = await startTestServer();
  try {
    // p-01 did not like user; liking p-01 should not match
    const swipe1 = await fetch(`${baseUrl}/swipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId: 'p-01', action: 'like' }),
    });
    assert.equal(swipe1.status, 201);
    assert.deepEqual(await swipe1.json(), { matched: false });

    // p-02 liked user; passing on p-02 should not match
    const swipe2 = await fetch(`${baseUrl}/swipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId: 'p-02', action: 'pass' }),
    });
    assert.equal(swipe2.status, 201);
    assert.deepEqual(await swipe2.json(), { matched: false });

    // p-04 liked user; liking p-04 should create a match
    const swipe3 = await fetch(`${baseUrl}/swipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId: 'p-04', action: 'like' }),
    });
    assert.equal(swipe3.status, 201);
    const swipe3Body = await swipe3.json();
    assert.equal(swipe3Body.matched, true);
    assert.equal(swipe3Body.profile.id, 'p-04');

    // Swiped profiles must never appear in feed again
    const feedRes = await fetch(`${baseUrl}/feed`);
    const feedBody = await feedRes.json();
    const feedIds = new Set(feedBody.profiles.map((p) => p.id));
    assert.equal(feedIds.has('p-01'), false);
    assert.equal(feedIds.has('p-02'), false);
    assert.equal(feedIds.has('p-04'), false);

    // Duplicate swipe should return 409
    const dupRes = await fetch(`${baseUrl}/swipe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId: 'p-04', action: 'like' }),
    });
    assert.equal(dupRes.status, 409);

    // GET /matches returns only mutual matches
    const matchesRes = await fetch(`${baseUrl}/matches`);
    assert.equal(matchesRes.status, 200);
    const matchesBody = await matchesRes.json();
    assert.equal(matchesBody.matches.length, 1);
    assert.equal(matchesBody.matches[0].id, 'p-04');
  } finally {
    server.close();
    db.close();
  }
});

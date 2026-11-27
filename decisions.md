# Technical & Product Decisions — Coy Discover (Part B)

## 1. Architecture & Backend Layering
- **Layered Express Architecture**: Separated the backend into `core/` (config, SQLite initialization, HTTP error types), `repositories/` (pure SQL queries & row mapping), `services/` (business rules & transaction boundaries), `api/` (controllers & Express routes), and `db/` (idempotent seed data). This keeps SQL out of HTTP handlers and makes business logic testable in isolation.
- **SQLite with `better-sqlite3` (WAL mode + foreign keys)**: Chose synchronous `better-sqlite3` over async drivers or flat JSON files. Transactions for recording a swipe and conditionally creating a match execute atomically, preventing race conditions and guaranteeing persistence across reloads.
- **Database-level Idempotency**: Enforced `UNIQUE (user_id, profile_id)` on both `swipes` and `matches` tables, and `CHECK (action IN ('like', 'pass'))` on `swipes`. Duplicate swipes return `409 Conflict` so a swiped profile can never be re-evaluated or reappear.

## 2. Privacy Guarantee (Coy's Core Promise)
- **Strict Projection in `ProfileRepository`**: `getUnswipedByUser` and `findById` explicitly select only public columns (`id, name, age, photo, bio, location, interests`) and never return `liked_user` in `GET /feed`.
- **Server-side Match Detection**: Incoming likes are checked internally inside `DiscoveryService.recordSwipe` only after the user submits a `like` swipe. The client only learns of a mutual like when `POST /swipe` returns `{ matched: true, profile }`.

## 3. Product & UX Decisions
- **Three-Tab Bottom Navigation (`Home`, `Discover`, `Matches`)**: Part B specifies a blank `Home` tab, a `Discover` tab, and a `Matches` view, while `design_theme.md` specifies a 3-item bottom navigation bar. Combining them into `Home` (blank), `Discover` (default active tab for immediate demo), and `Matches` (with live match count) satisfies both requirements cleanly.
- **Unified Pointer Events for Swipe Gestures**: Used Pointer Events (`onPointerDown`/`Move`/`Up`/`Cancel` with `setPointerCapture` and `touch-action: none`) instead of separate touch/mouse handlers or heavy drag libraries. This supports mobile touch dragging and desktop mouse dragging uniformly, alongside desktop Pass/Like buttons and `ArrowLeft`/`ArrowRight` keyboard shortcuts.
- **Graceful Image Fallback**: Seeded 32 diverse profiles with placeholder photos, while `SwipeCard` and `Avatar` fall back to Coy's pastel initial avatars if an image fails to load.
- **No Auto-Reset on Empty Feed**: Because the spec requires that a swiped profile must never appear again, exhausting the feed displays a clear empty state directing the user to their `Matches` tab rather than recycling swiped profiles.
- **Native `<dialog>` for Match Celebration**: Used native `<dialog closedby="any">` with `showModal()` for the "It's a match!" modal (plus a pointer-bounds fallback for browsers without `closedBy` support), giving native top-layer rendering, `Esc` dismissal, focus trapping, and scroll containment without custom overlay libraries.

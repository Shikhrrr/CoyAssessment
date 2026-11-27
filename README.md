# Coy SDE Intern Assessment — Part B ("Discover" Tab)

Standalone implementation of **Part B** from [assignment_coy.pdf](assignment_coy.pdf): a swipe-based discovery and mutual matching feature built with **React (Vite)**, **Node.js + Express**, and **SQLite (`better-sqlite3`)**, styled according to [design_theme.md](design_theme.md).

![Discover Profile Card](screenshots_readme/profile_card.png)

---

## Table of Contents

- [Assignment Requirements & Fulfillment](#assignment-requirements--fulfillment)
  - [1. Tab Layout & Tech Stack](#1-tab-layout--tech-stack)
  - [2. Profile Data & Seeding](#2-profile-data--seeding)
  - [3. Swipe Experience](#3-swipe-experience)
  - [4. Matching & Privacy Rule](#4-matching--privacy-rule)
  - [5. Backend APIs & Persistence](#5-backend-apis--persistence)
- [Visual Walkthrough](#visual-walkthrough)
- [Architecture & Database Schema](#architecture--database-schema)
- [Project Structure](#project-structure)
- [Setup & Verification](#setup--verification)

---

## Assignment Requirements & Fulfillment

### 1. Tab Layout & Tech Stack

| Requirement | Implementation |
| :--- | :--- |
| **Tab bar with blank "Home" tab & "Discover" tab** | [BottomNav.jsx](frontend/src/components/BottomNav.jsx) renders three tabs (`Home`, `Discover`, `Matches`). [HomeView.jsx](frontend/src/views/HomeView.jsx) is intentionally kept blank (`return null`), while discovery functionality lives in [DiscoverView.jsx](frontend/src/views/DiscoverView.jsx). |
| **Mobile-first React.js frontend** | Built with React 19 + Vite 6 using a mobile-first centered shell ([global.css](frontend/src/styles/global.css)) and [design_theme.md](design_theme.md) tokens ([tokens.css](frontend/src/styles/tokens.css)). |
| **Node.js + Express backend** | Layered Express 5 server in [backend/src](backend/src) (`api/`, `services/`, `repositories/`, `core/`). |
| **SQLite database, single logged-in user** | Uses `better-sqlite3` (`data/coy.db`) with a fixed `currentUserId: 'demo-user'` in [config.js](backend/src/core/config.js) (no external auth). |

### 2. Profile Data & Seeding

- **32 seeded profiles** (exceeding the minimum of 30) in [seed.js](backend/src/db/seed.js), each with `name`, `age`, `photo`, `bio`, `location` (city or college), and `interests`.
- **Pre-seeded incoming likes**: 12 of the 32 profiles (including `p-02` Meera and `p-04` Ananya early in the deck) have `likedUser: true` so mutual matches can be demonstrated immediately.
- **Automatic idempotent seeding**: [seedProfiles](backend/src/db/seed.js) runs on server startup only when the `profiles` table is empty.

### 3. Swipe Experience

- **One card at a time**: [DiscoverView.jsx](frontend/src/views/DiscoverView.jsx) renders the active profile card on top with the next card peeking underneath.
- **Mobile drag & desktop controls**: [SwipeCard.jsx](frontend/src/components/SwipeCard.jsx) uses Pointer Events (`onPointerDown`, `onPointerMove`, `onPointerUp`, `setPointerCapture`, `touch-action: none`) for both mobile touch and desktop mouse dragging, paired with circular Pass/Like buttons and `ArrowLeft`/`ArrowRight` keyboard shortcuts.
- **Visual feedback & animations**: Dragging reveals angled `LIKE` / `PASS` sticker stamps proportional to drag distance, springs back if released under `90px`, and animates card fly-off on commit.
- **Never reappear**: Swipes are persisted in SQLite (`UNIQUE (user_id, profile_id)`), and `GET /feed` filters out all swiped profiles via `NOT EXISTS`.
- **Clear empty state**: When no unswiped profiles remain, [DiscoverView.jsx](frontend/src/views/DiscoverView.jsx) displays a caught-up card with a direct action to view matches.

### 4. Matching & Privacy Rule

- **Mutual-only matching**: Inside [DiscoveryService.recordSwipe](backend/src/services/discoveryService.js), a match row is created only when `action === 'like'` and `profileRepo.hasLikedUser(profileId)` is true.
- **"It's a match!" modal**: When a mutual match occurs, [MatchModal.jsx](frontend/src/components/MatchModal.jsx) opens a native `<dialog>` via `showModal()` with options to **View Matches** or **Keep Swiping**.
- **"Matches" view**: [MatchesView.jsx](frontend/src/views/MatchesView.jsx) lists all mutual matches from `GET /matches`.
- **Never reveal incoming likes unless mutual**: [ProfileRepository](backend/src/repositories/profileRepository.js) explicitly selects only public columns (`id, name, age, photo, bio, location, interests`) and never includes `liked_user` in `GET /feed` responses. This is verified by automated tests in [discovery.test.js](backend/tests/discovery.test.js).

### 5. Backend APIs & Persistence

| Endpoint | Requirement | Implementation |
| :--- | :--- | :--- |
| `GET /feed` | Return profiles not yet swiped on | [discoveryController.js](backend/src/api/discoveryController.js) → `ProfileRepository.getUnswipedByUser` (`NOT EXISTS` against `swipes`). |
| `POST /swipe` | Record `like` or `pass` and return match status | Validates `{ profileId, action }`, rejects duplicate swipes with `409 Conflict`, and returns `{ matched: boolean, profile? }`. |
| `GET /matches` | Return mutual matches | [MatchRepository.listByUser](backend/src/repositories/matchRepository.js) joins `matches` with `profiles` ordered by `matched_at DESC`. |
| **Reload persistence** | Swipes & matches survive page reloads | Stored in SQLite (`data/coy.db`) with `WAL` mode and `FOREIGN KEY` constraints in [db.js](backend/src/core/db.js). |

---

## Visual Walkthrough

### Discover Card & Swipe Gestures
![Discover Profile Card](screenshots_readme/profile_card.png)

### Mutual Match Moment ("It's a match!")
![It's a Match Modal](screenshots_readme/itsamatch.png)

### Matches View (Mutual Matches Only)
![Matches View](screenshots_readme/view_matches.png)

---

## Architecture & Database Schema

```mermaid
flowchart LR
    FE["React + Vite<br/>(Discover / Matches / Home)"] -- "REST (/api)" --> API["API Layer<br/>routes.js & controller"]
    API --> SVC["Service Layer<br/>discoveryService.js"]
    SVC --> REPO["Repositories<br/>Profile / Swipe / Match"]
    REPO --> DB[("SQLite (coy.db)<br/>profiles, swipes, matches")]
```

```mermaid
erDiagram
    profiles ||--o{ swipes : "targeted_by"
    profiles ||--o{ matches : "matched_in"

    profiles {
        text id PK
        text name
        integer age
        text photo
        text bio
        text location
        text interests
        integer liked_user
    }

    swipes {
        integer id PK
        text user_id
        text profile_id FK
        text action
        text created_at
    }

    matches {
        integer id PK
        text user_id
        text profile_id FK
        text matched_at
    }
```

---

## Project Structure

```text
CoyAssessment/
├── .gitignore
├── README.md
├── decisions.md                        # Technical & product decisions
├── design_theme.md                     # UI theme specification
├── screenshots_readme/                 # Verification screenshots
│   ├── profile_card.png
│   ├── itsamatch.png
│   └── view_matches.png
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── tests/discovery.test.js         # Feed privacy, swipe & match tests
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── api/                        # Express routes & controller
│       ├── core/                       # Config, SQLite init, HTTP errors
│       ├── db/                         # 32-profile seed script
│       ├── repositories/               # SQLite queries
│       ├── schemas/                    # Request validation & public DTOs
│       └── services/                   # Swipe & mutual-match transactions
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js                  # Proxies /api -> http://localhost:4000
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── api/discoveryApi.js
        ├── components/                 # Avatar, BottomNav, BrandLogo, MatchModal, SwipeCard
        ├── styles/                     # tokens.css & global.css
        └── views/                      # HomeView, DiscoverView, MatchesView
```

---

## Setup & Verification

### Prerequisites
- Node.js 20+ and npm

### 1. Start Backend (`http://localhost:4000`)
```bash
cd backend
npm install
npm start
```

### 2. Start Frontend (`http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev
```

### 3. Run Automated Tests
```bash
cd backend
npm test
```
Verifies `GET /feed` returns 30+ profiles without `likedUser`/`liked_user`, `POST /swipe` persists likes/passes, swiped profiles never reappear, duplicate swipes return `409`, and `GET /matches` returns only mutual matches.

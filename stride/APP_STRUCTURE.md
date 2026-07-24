# APP_STRUCTURE.md — Roadmap & Goals Tracker

## Tech Stack

- **Next.js 15 (App Router)** — used purely as a client-rendered SPA shell, no server actions/API routes.
- **TypeScript** — strict mode.
- **Tailwind CSS** — styling, per `DESIGN.md`.
- **Offline storage** — `localStorage` via a small persistence layer, wrapped by **Zustand + `persist` middleware**. No backend, no auth, no sync — everything lives on-device.
- **State management** — Zustand stores (lightweight, no boilerplate, plays well with `persist`).
- **Optional libs**: `nanoid` (IDs), `date-fns` (dates), `framer-motion` (the stamp/card entrance motion from DESIGN.md), `lucide-react` (base icons, styled over per design system).

This is intentionally a **local-first, single-user SPA** — every route is client-rendered (`"use client"`), and data never leaves the browser except via manual export/import.

---

## Directory Structure

```
roadmap-app/
├── app/
│   ├── layout.tsx                 # Root layout: fonts, PaperBackground, Nav shell
│   ├── page.tsx                   # Dashboard (/)
│   ├── globals.css                # Tailwind base + paper texture/grain styles
│   │
│   ├── roadmap/
│   │   └── page.tsx                # Visual timeline of all goals
│   │
│   ├── goals/
│   │   ├── page.tsx                # Goals list / board view
│   │   └── [id]/
│   │       └── page.tsx            # Single goal detail (milestones, notes, progress)
│   │
│   ├── wall/
│   │   └── page.tsx                # Corkboard vision-board view (see Features)
│   │
│   ├── journal/
│   │   └── page.tsx                # Reflection entries, standalone or linked to a goal
│   │
│   ├── review/
│   │   └── page.tsx                # Guided weekly/monthly review flow
│   │
│   ├── archive/
│   │   └── page.tsx                # Completed / abandoned goals
│   │
│   └── settings/
│       └── page.tsx                # Theme toggle, data export/import, reset
│
├── components/
│   ├── ui/                         # Paper-styled primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── ProgressBar.tsx
│   │   └── Stamp.tsx                # Completion seal component
│   │
│   ├── goals/
│   │   ├── GoalCard.tsx
│   │   ├── GoalForm.tsx             # Create/edit goal (modal)
│   │   ├── MilestoneList.tsx
│   │   ├── MilestoneItem.tsx
│   │   └── CategoryTag.tsx
│   │
│   ├── roadmap/
│   │   ├── Timeline.tsx
│   │   ├── TimelineNode.tsx
│   │   └── PathConnector.tsx        # Hand-drawn SVG connector line
│   │
│   ├── wall/
│   │   ├── CorkBoard.tsx
│   │   └── PinnedCard.tsx
│   │
│   ├── journal/
│   │   ├── JournalEntry.tsx
│   │   └── JournalForm.tsx
│   │
│   ├── review/
│   │   └── ReviewFlow.tsx           # Step-by-step reflection prompts
│   │
│   └── layout/
│       ├── Sidebar.tsx              # Primary nav
│       ├── Header.tsx
│       ├── PaperBackground.tsx      # Grain/texture overlay wrapper
│       └── EmptyState.tsx
│
├── lib/
│   ├── store/
│   │   ├── goalsStore.ts            # Zustand store (goals + milestones), persisted
│   │   ├── journalStore.ts
│   │   └── uiStore.ts               # Theme, sidebar state, modals
│   │
│   ├── types/
│   │   ├── goal.ts
│   │   ├── milestone.ts
│   │   └── journal.ts
│   │
│   ├── utils/
│   │   ├── id.ts
│   │   ├── date.ts
│   │   ├── streak.ts                # Streak calculation helpers
│   │   └── exportImport.ts          # JSON backup/restore logic
│   │
│   └── hooks/
│       ├── useGoals.ts
│       ├── useJournal.ts
│       └── useStreak.ts
│
├── public/
│   ├── textures/                    # Paper grain, noise SVGs
│   └── fonts/                       # (if self-hosting beyond next/font)
│
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Routes

| Route | Purpose |
|---|---|
| `/` | Dashboard — active goals summary, streaks, "up next" milestones, quick-add |
| `/roadmap` | Visual, chronological timeline of all goals plotted against target dates |
| `/goals` | Full list/board of goals, filterable by category & status |
| `/goals/[id]` | Goal detail — milestones, progress, linked journal entries, notes |
| `/wall` | Corkboard-style vision board — freeform pinned goal cards |
| `/journal` | All reflection entries, optionally filtered by linked goal |
| `/review` | Guided weekly/monthly review — prompts + auto-pulled stats |
| `/archive` | Completed and abandoned goals, read-only-ish view |
| `/settings` | Theme, export/import JSON, clear data |

Goal creation/editing happens via a **modal** (`GoalForm`) rather than a dedicated route, to keep the app feeling like one continuous desk rather than a multi-page form flow.

---

## Data Model

```ts
// lib/types/goal.ts
type GoalStatus = "active" | "paused" | "completed" | "archived";
type GoalCategory = "career" | "health" | "learning" | "personal" | "finance" | "custom";

interface Goal {
  id: string;
  title: string;
  description?: string;
  category: GoalCategory;
  customCategoryLabel?: string;
  status: GoalStatus;
  priority: "low" | "medium" | "high";
  targetDate?: string;          // ISO date
  createdAt: string;
  completedAt?: string;
  milestones: Milestone[];
  color?: string;                // overrides category default accent
  pinnedOnWall?: boolean;
  wallPosition?: { x: number; y: number; rotation: number };
}

// lib/types/milestone.ts
interface Milestone {
  id: string;
  goalId: string;
  title: string;
  done: boolean;
  dueDate?: string;
  order: number;
  completedAt?: string;
}

// lib/types/journal.ts
interface JournalEntry {
  id: string;
  goalId?: string;               // optional link to a goal
  content: string;
  mood?: "great" | "good" | "neutral" | "hard";
  createdAt: string;
}
```

---

## Offline Storage Approach

- **Zustand `persist` middleware** writes each store to `localStorage` under its own key (`roadmap-goals`, `roadmap-journal`), debounced automatically.
- No IndexedDB needed at this scale — localStorage is simple, synchronous, and sufficient for a single-user goal tracker (well under the ~5MB limit for realistic data volumes).
- **Export/Import**: Settings page lets the user download all app data as a single JSON file, and re-import it — this is the only "backup" mechanism since there's no backend. Treat this as a first-class feature, not an afterthought, since local-only storage means data loss risk (browser clear, device change) is real.

---

## Core Features

1. **Goal creation & tracking** — title, description, category, priority, target date, status.
2. **Milestones** — break any goal into ordered sub-steps with their own due dates and completion state.
3. **Progress calculation** — auto-derived from milestone completion ratio, shown on cards and detail pages.
4. **Roadmap timeline view** — all goals plotted chronologically, visually distinguishing overdue / on-track / completed.
5. **Category system** — career, health, learning, personal, finance, custom — each with a distinct accent color (per DESIGN.md).
6. **Dashboard** — "what's active," "what's overdue," "what's next," current streaks, at a glance.
7. **Journal** — freeform reflection entries, optionally tied to a specific goal, mood-tagged.
8. **Guided review flow** — weekly/monthly prompts ("what moved forward this week?", "what's stuck?") that auto-pull relevant stats to make reflection quick instead of a blank page.
9. **Vision Wall** — a freeform corkboard where goals can be pinned and spatially arranged, for the more visual/maximalist "big picture" view.
10. **Streaks** — lightweight streak counter for goals with recurring/habitual milestones (e.g. journaling itself, or habit-style goals).
11. **Archive** — completed/abandoned goals move out of the active views but stay browsable.
12. **Export/Import (JSON backup)** — essential given no backend; treated as core, not optional.
13. **Search & filter** — across goals and journal entries, by category, status, or keyword.
14. **Theme toggle** — light "daylight paper" and dark "desk lamp" modes (see DESIGN.md §1).

---

## Deliberately Left Out (keeping scope tight)

- No accounts, auth, or multi-device sync — single browser, single user, by design.
- No notifications/reminders system (would require a backend or service worker complexity disproportionate to project size).
- No collaboration/sharing features.
- No AI-generated suggestions — keep the tool a personal, manual reflection space rather than an automated one.

These can be revisited later, but the app is meant to stay a focused, personal tool rather than growing into a project-management platform.

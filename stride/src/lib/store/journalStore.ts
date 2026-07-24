"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { JournalEntry, Mood } from "@/lib/types/journal";
import { generateId } from "@/lib/utils/id";

interface JournalState {
  entries: JournalEntry[];
  filterGoalId: string | "all";
  filterMood: Mood | "all";

  addEntry: (content: string, mood?: Mood, goalId?: string) => void;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteEntry: (id: string) => void;
  setFilterGoalId: (goalId: string | "all") => void;
  setFilterMood: (mood: Mood | "all") => void;
  importEntries: (entries: JournalEntry[]) => void;
  clearAll: () => void;
}

const SEED_ENTRIES: JournalEntry[] = [
  {
    id: "je-1",
    goalId: "goal-2",
    content: "Today's run felt surprisingly effortless. The weather was crisp, and I found a steady rhythm early on. I'm starting to see the payoff from the interval training over the past few weeks.\n\nI pushed a bit harder on the final hill and didn't feel completely winded at the top. It's a small victory, but it gives me confidence for the upcoming race.",
    mood: "great",
    createdAt: "2023-10-24T08:30:00.000Z",
  },
  {
    id: "je-2",
    goalId: "goal-4",
    content: "Struggling to focus on reading this week. Mind is too cluttered with work stuff. I tried sitting down for an hour tonight but only made it through a few pages before getting distracted.\n\nMaybe I need to switch genres or try reading earlier in the day when my brain isn't as fried.",
    mood: "hard",
    createdAt: "2023-10-22T20:15:00.000Z",
  },
  {
    id: "je-3",
    content: "A quiet Sunday. Spent most of the morning reorganizing the study. It's amazing how clearing physical space helps clear mental space. Feeling much more prepared for the week ahead.",
    mood: "good",
    createdAt: "2023-10-20T11:00:00.000Z",
  },
  {
    id: "je-4",
    goalId: "goal-1",
    content: "Notes from the crucial design review with stakeholders regarding the new design system components. Got positive feedback on the token structure.",
    mood: "good",
    createdAt: "2024-09-12T14:00:00.000Z",
  },
  {
    id: "je-5",
    goalId: "goal-1",
    content: "Official confirmation from HR and next steps for the transition. It's been a long road but the milestone tracking really helped keep me focused.",
    mood: "great",
    createdAt: "2024-10-05T09:00:00.000Z",
  },
];

export const useJournalStore = create<JournalState>()(
  persist(
    (set) => ({
      entries: SEED_ENTRIES,
      filterGoalId: "all",
      filterMood: "all",

      addEntry: (content, mood, goalId) => {
        const entry: JournalEntry = {
          id: generateId(),
          content,
          mood,
          goalId,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ entries: [entry, ...state.entries] }));
      },

      updateEntry: (id, updates) =>
        set((state) => ({
          entries: state.entries.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        })),

      deleteEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),

      setFilterGoalId: (goalId) => set({ filterGoalId: goalId }),
      setFilterMood: (mood) => set({ filterMood: mood }),
      importEntries: (entries) => set({ entries }),
      clearAll: () => set({ entries: [] }),
    }),
    {
      name: "chronicle-journal",
    }
  )
);

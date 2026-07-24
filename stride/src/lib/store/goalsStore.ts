"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Goal, GoalStatus, GoalCategory } from "@/lib/types/goal";
import type { Milestone } from "@/lib/types/milestone";
import { generateId } from "@/lib/utils/id";

interface GoalsState {
  goals: Goal[];
  searchQuery: string;
  filterCategory: GoalCategory | "all";
  filterStatus: GoalStatus | "all";

  // Goal actions
  addGoal: (goal: Omit<Goal, "id" | "createdAt" | "milestones">) => string;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  completeGoal: (id: string) => void;
  archiveGoal: (id: string) => void;
  reactivateGoal: (id: string) => void;

  // Milestone actions
  addMilestone: (goalId: string, title: string, dueDate?: string) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;
  updateMilestone: (goalId: string, milestoneId: string, updates: Partial<Milestone>) => void;
  deleteMilestone: (goalId: string, milestoneId: string) => void;

  // Wall actions
  pinToWall: (goalId: string, position: { x: number; y: number; rotation: number }) => void;
  unpinFromWall: (goalId: string) => void;

  // Filter actions
  setSearchQuery: (query: string) => void;
  setFilterCategory: (category: GoalCategory | "all") => void;
  setFilterStatus: (status: GoalStatus | "all") => void;

  // Data management
  importGoals: (goals: Goal[]) => void;
  clearAll: () => void;
}

const SEED_GOALS: Goal[] = [
  {
    id: "goal-1",
    title: "Senior Designer Promotion",
    description: "Complete the leadership training module and lead two major feature redesigns.",
    category: "career",
    status: "completed",
    priority: "high",
    targetDate: "2024-10-15",
    createdAt: "2024-01-15",
    completedAt: "2024-10-12",
    milestones: [
      { id: "ms-1a", goalId: "goal-1", title: "Complete Design System Audit", done: true, order: 0, completedAt: "2024-04-20", note: "Found 43 inconsistencies. Documented all." },
      { id: "ms-1b", goalId: "goal-1", title: "Lead Q2 Planning Workshop", done: true, order: 1, completedAt: "2024-06-15", note: "Went really well, engineers were aligned." },
      { id: "ms-1c", goalId: "goal-1", title: "Mentor Junior Designer", done: true, order: 2, completedAt: "2024-08-01", note: "Weekly 1:1s established." },
      { id: "ms-1d", goalId: "goal-1", title: "Present Portfolio for Review", done: true, order: 3, completedAt: "2024-10-05", note: "Approved by VP of Design!" },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-2",
    title: "Half Marathon Prep",
    description: "Follow the 12-week training schedule. Focus on zone 2 heart rate.",
    category: "health",
    status: "completed",
    priority: "high",
    targetDate: "2023-10-14",
    createdAt: "2023-07-01",
    completedAt: "2023-10-14",
    milestones: [
      { id: "ms-2a", goalId: "goal-2", title: "Complete Week 4 Training", done: true, order: 0, completedAt: "2023-07-29" },
      { id: "ms-2b", goalId: "goal-2", title: "10-Mile Long Run", done: true, order: 1, completedAt: "2023-09-05" },
      { id: "ms-2c", goalId: "goal-2", title: "Race Day", done: true, order: 2, completedAt: "2023-10-14" },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-3",
    title: "Master Three.js",
    description: "Build 3 interactive webGL scenes to understand shaders and camera controls.",
    category: "learning",
    status: "active",
    priority: "medium",
    targetDate: "2024-12-31",
    createdAt: "2024-06-01",
    milestones: [
      { id: "ms-3a", goalId: "goal-3", title: "Basic Cube & Lighting", done: true, order: 0, completedAt: "2024-07-15" },
      { id: "ms-3b", goalId: "goal-3", title: "Custom Shader Material", done: false, order: 1 },
      { id: "ms-3c", goalId: "goal-3", title: "Particle System", done: false, order: 2 },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-4",
    title: "Read 24 Books",
    description: "Fiction and non-fiction mix. Focus on classics this year.",
    category: "personal",
    status: "active",
    priority: "low",
    targetDate: "2024-12-31",
    createdAt: "2024-01-01",
    milestones: Array.from({ length: 24 }, (_, i) => ({
      id: `ms-4-${i}`,
      goalId: "goal-4",
      title: `Book ${i + 1}`,
      done: i < 12,
      order: i,
      completedAt: i < 12 ? `2024-0${Math.min(i + 1, 9)}-15` : undefined,
    })),
    pinnedOnWall: false,
  },
  {
    id: "goal-5",
    title: "Write 500 Words Daily",
    description: "Working on the rough draft for the new short story collection. Focusing on dialogue today.",
    category: "personal",
    status: "active",
    priority: "high",
    createdAt: "2024-03-01",
    milestones: [
      { id: "ms-5a", goalId: "goal-5", title: "Outline Complete", done: true, order: 0, completedAt: "2024-03-15" },
      { id: "ms-5b", goalId: "goal-5", title: "First Draft Ch. 1-3", done: true, order: 1, completedAt: "2024-05-01" },
      { id: "ms-5c", goalId: "goal-5", title: "First Draft Ch. 4-6", done: true, order: 2, completedAt: "2024-07-01" },
      { id: "ms-5d", goalId: "goal-5", title: "Publish First Draft", done: false, order: 3, dueDate: "2024-10-24" },
      { id: "ms-5e", goalId: "goal-5", title: "Beta Reader Feedback", done: false, order: 4 },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-6",
    title: "Morning Walk Routine",
    description: "30 minutes minimum before checking emails. Route through the park.",
    category: "health",
    status: "active",
    priority: "medium",
    createdAt: "2024-02-01",
    milestones: [
      { id: "ms-6a", goalId: "goal-6", title: "Week 1 — Establish habit", done: true, order: 0, completedAt: "2024-02-07" },
      { id: "ms-6b", goalId: "goal-6", title: "Week 4 — No skips", done: true, order: 1, completedAt: "2024-02-28" },
      { id: "ms-6c", goalId: "goal-6", title: "Month 2 — Increase to 45min", done: true, order: 2, completedAt: "2024-04-01" },
      { id: "ms-6d", goalId: "goal-6", title: "Month 3 — Rain or shine", done: true, order: 3, completedAt: "2024-05-01" },
      { id: "ms-6e", goalId: "goal-6", title: "Month 4 — Track distance", done: true, order: 4, completedAt: "2024-06-01" },
      { id: "ms-6f", goalId: "goal-6", title: "6 Month Checkpoint", done: false, order: 5 },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-7",
    title: "Learn Italian",
    description: "Complete B1 level certification before the trip to Rome.",
    category: "learning",
    status: "active",
    priority: "medium",
    targetDate: "2024-09-30",
    createdAt: "2024-01-15",
    milestones: [
      { id: "ms-7a", goalId: "goal-7", title: "A1 Level Complete", done: true, order: 0, completedAt: "2024-03-20" },
      { id: "ms-7b", goalId: "goal-7", title: "A2 Level Complete", done: true, order: 1, completedAt: "2024-06-10" },
      { id: "ms-7c", goalId: "goal-7", title: "B1 Exam Prep", done: false, order: 2 },
      { id: "ms-7d", goalId: "goal-7", title: "B1 Certification", done: false, order: 3 },
    ],
    pinnedOnWall: true,
    wallPosition: { x: 5, y: 10, rotation: -2 },
  },
  {
    id: "goal-8",
    title: "Launch Design Studio",
    description: "Start freelance design studio. Build portfolio, register domain, land first clients.",
    category: "career",
    status: "active",
    priority: "high",
    targetDate: "2025-03-01",
    createdAt: "2024-06-01",
    milestones: [
      { id: "ms-8a", goalId: "goal-8", title: "Register domain", done: true, order: 0, completedAt: "2024-06-15" },
      { id: "ms-8b", goalId: "goal-8", title: "Draft portfolio", done: true, order: 1, completedAt: "2024-08-01" },
      { id: "ms-8c", goalId: "goal-8", title: "Contact 5 potential clients", done: false, order: 2 },
    ],
    pinnedOnWall: true,
    wallPosition: { x: 25, y: 45, rotation: 1 },
  },
  {
    id: "goal-9",
    title: "Marathon Training",
    description: "Week 8/16: Long runs up to 18 miles.",
    category: "health",
    status: "active",
    priority: "high",
    targetDate: "2025-04-15",
    createdAt: "2024-08-01",
    milestones: [
      { id: "ms-9a", goalId: "goal-9", title: "Base building phase", done: true, order: 0, completedAt: "2024-09-01" },
      { id: "ms-9b", goalId: "goal-9", title: "10-mile long run", done: true, order: 1, completedAt: "2024-10-01" },
      { id: "ms-9c", goalId: "goal-9", title: "18-mile long run", done: false, order: 2 },
      { id: "ms-9d", goalId: "goal-9", title: "Race Day", done: false, order: 3 },
    ],
    pinnedOnWall: true,
    wallPosition: { x: 60, y: 55, rotation: 2 },
  },
  {
    id: "goal-10",
    title: "Save Emergency Fund",
    description: "Hit the 6-month expenses target. Feels like a huge weight lifted off my shoulders.",
    category: "finance",
    status: "completed",
    priority: "high",
    targetDate: "2023-06-30",
    createdAt: "2022-12-01",
    completedAt: "2023-06-30",
    milestones: [
      { id: "ms-10a", goalId: "goal-10", title: "1 month saved", done: true, order: 0, completedAt: "2023-01-31" },
      { id: "ms-10b", goalId: "goal-10", title: "3 months saved", done: true, order: 1, completedAt: "2023-03-31" },
      { id: "ms-10c", goalId: "goal-10", title: "6 months saved", done: true, order: 2, completedAt: "2023-06-30" },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-11",
    title: "Learn Mandarin",
    description: "Realized I simply don't have the 15 hours a week required to make meaningful progress right now. Paused indefinitely.",
    category: "learning",
    status: "archived",
    priority: "low",
    createdAt: "2023-03-01",
    milestones: [
      { id: "ms-11a", goalId: "goal-11", title: "Complete HSK 1", done: true, order: 0, completedAt: "2023-06-01" },
      { id: "ms-11b", goalId: "goal-11", title: "Complete HSK 2", done: false, order: 1 },
    ],
    pinnedOnWall: false,
  },
  {
    id: "goal-12",
    title: "Write a Novel",
    description: "Got to chapter 4. The plot fell apart. Need to study story structure before attempting again.",
    category: "personal",
    status: "archived",
    priority: "medium",
    createdAt: "2022-06-01",
    milestones: [
      { id: "ms-12a", goalId: "goal-12", title: "Outline", done: true, order: 0, completedAt: "2022-07-01" },
      { id: "ms-12b", goalId: "goal-12", title: "Chapter 1-4", done: true, order: 1, completedAt: "2022-10-01" },
      { id: "ms-12c", goalId: "goal-12", title: "Chapter 5-10", done: false, order: 2 },
    ],
    pinnedOnWall: false,
  },
];

export const useGoalsStore = create<GoalsState>()(
  persist(
    (set) => ({
      goals: SEED_GOALS,
      searchQuery: "",
      filterCategory: "all",
      filterStatus: "all",

      addGoal: (goalData) => {
        const id = generateId();
        const goal: Goal = {
          ...goalData,
          id,
          createdAt: new Date().toISOString(),
          milestones: [],
        };
        set((state) => ({ goals: [goal, ...state.goals] }));
        return id;
      },

      updateGoal: (id, updates) =>
        set((state) => ({
          goals: state.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
        })),

      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),

      completeGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id
              ? { ...g, status: "completed" as const, completedAt: new Date().toISOString() }
              : g
          ),
        })),

      archiveGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, status: "archived" as const } : g
          ),
        })),

      reactivateGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, status: "active" as const, completedAt: undefined } : g
          ),
        })),

      addMilestone: (goalId, title, dueDate) =>
        set((state) => ({
          goals: state.goals.map((g) => {
            if (g.id !== goalId) return g;
            const milestone: Milestone = {
              id: generateId(),
              goalId,
              title,
              done: false,
              dueDate,
              order: g.milestones.length,
            };
            return { ...g, milestones: [...g.milestones, milestone] };
          }),
        })),

      toggleMilestone: (goalId, milestoneId) =>
        set((state) => ({
          goals: state.goals.map((g) => {
            if (g.id !== goalId) return g;
            return {
              ...g,
              milestones: g.milestones.map((m) =>
                m.id === milestoneId
                  ? { ...m, done: !m.done, completedAt: !m.done ? new Date().toISOString() : undefined }
                  : m
              ),
            };
          }),
        })),

      updateMilestone: (goalId, milestoneId, updates) =>
        set((state) => ({
          goals: state.goals.map((g) => {
            if (g.id !== goalId) return g;
            return {
              ...g,
              milestones: g.milestones.map((m) =>
                m.id === milestoneId ? { ...m, ...updates } : m
              ),
            };
          }),
        })),

      deleteMilestone: (goalId, milestoneId) =>
        set((state) => ({
          goals: state.goals.map((g) => {
            if (g.id !== goalId) return g;
            return {
              ...g,
              milestones: g.milestones.filter((m) => m.id !== milestoneId),
            };
          }),
        })),

      pinToWall: (goalId, position) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === goalId ? { ...g, pinnedOnWall: true, wallPosition: position } : g
          ),
        })),

      unpinFromWall: (goalId) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === goalId ? { ...g, pinnedOnWall: false, wallPosition: undefined } : g
          ),
        })),

      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setFilterStatus: (status) => set({ filterStatus: status }),

      importGoals: (goals) => set({ goals }),
      clearAll: () => set({ goals: [] }),
    }),
    {
      name: "chronicle-goals",
    }
  )
);

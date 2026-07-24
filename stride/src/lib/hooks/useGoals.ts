"use client";

import { useMemo } from "react";
import { useGoalsStore } from "@/lib/store/goalsStore";
import { calculateProgress } from "@/lib/utils/progress";
import type { Goal } from "@/lib/types/goal";
import type { Milestone } from "@/lib/types/milestone";

/** Convenience hook with computed goal lists */
export function useGoals() {
  const store = useGoalsStore();

  const activeGoals = useMemo(
    () => store.goals.filter((g) => g.status === "active"),
    [store.goals]
  );

  const completedGoals = useMemo(
    () => store.goals.filter((g) => g.status === "completed"),
    [store.goals]
  );

  const archivedGoals = useMemo(
    () => store.goals.filter((g) => g.status === "archived"),
    [store.goals]
  );

  const pinnedGoals = useMemo(
    () => store.goals.filter((g) => g.pinnedOnWall && g.status === "active"),
    [store.goals]
  );

  const upcomingMilestones = useMemo(() => {
    const milestones: (Milestone & { goalTitle: string; goalCategory: Goal["category"] })[] = [];
    for (const goal of activeGoals) {
      for (const ms of goal.milestones) {
        if (!ms.done) {
          milestones.push({
            ...ms,
            goalTitle: goal.title,
            goalCategory: goal.category,
          });
        }
      }
    }
    return milestones
      .sort((a, b) => {
        if (a.dueDate && b.dueDate) return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        if (a.dueDate) return -1;
        if (b.dueDate) return 1;
        return 0;
      })
      .slice(0, 5);
  }, [activeGoals]);

  const filteredGoals = useMemo(() => {
    let filtered = store.goals;

    if (store.filterStatus !== "all") {
      filtered = filtered.filter((g) => g.status === store.filterStatus);
    }
    if (store.filterCategory !== "all") {
      filtered = filtered.filter((g) => g.category === store.filterCategory);
    }
    if (store.searchQuery) {
      const q = store.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.description?.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [store.goals, store.filterStatus, store.filterCategory, store.searchQuery]);

  const goalWithProgress = useMemo(
    () =>
      store.goals.map((g) => ({
        ...g,
        progress: calculateProgress(g.milestones),
      })),
    [store.goals]
  );

  return {
    ...store,
    activeGoals,
    completedGoals,
    archivedGoals,
    pinnedGoals,
    upcomingMilestones,
    filteredGoals,
    goalWithProgress,
  };
}

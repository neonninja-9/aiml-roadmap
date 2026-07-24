"use client";

import { use } from "react";
import { useGoalsStore } from "@/lib/store/goalsStore";
import { useJournalStore } from "@/lib/store/journalStore";
import { useHydration } from "@/lib/hooks/useHydration";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Stamp } from "@/components/ui/Stamp";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { MilestoneList } from "@/components/goals/MilestoneList";
import { JournalEntryCard } from "@/components/journal/JournalEntryCard";
import { calculateProgress, milestoneFraction } from "@/lib/utils/progress";
import { formatDate } from "@/lib/utils/date";
import { getCategoryColor } from "@/lib/utils/category";

export default function GoalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const hydrated = useHydration();
  const goals = useGoalsStore((s) => s.goals);
  const completeGoal = useGoalsStore((s) => s.completeGoal);
  const archiveGoal = useGoalsStore((s) => s.archiveGoal);
  const reactivateGoal = useGoalsStore((s) => s.reactivateGoal);
  const journalEntries = useJournalStore((s) => s.entries);

  const goal = goals.find((g) => g.id === id);
  const linkedEntries = journalEntries.filter((e) => e.goalId === id);

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse space-y-8">
          <div className="h-16 bg-paper-200 rounded-sm w-64" />
          <div className="h-96 bg-paper-200 rounded-sm" />
        </div>
      </>
    );
  }

  if (!goal) {
    return (
      <>
        <div className="text-center py-20">
          <MaterialIcon icon="search_off" className="text-ink-300 mb-4" size="xl" />
          <h2 className="text-headline-sm text-primary mb-2">Goal not found</h2>
          <p className="font-hand text-handwritten text-ink-300">
            This page must have fallen out of the journal...
          </p>
        </div>
      </>
    );
  }

  const progress = calculateProgress(goal.milestones);
  const accentColor = getCategoryColor(goal.category);
  const isCompleted = goal.status === "completed";
  const isArchived = goal.status === "archived";

  return (
    </>
  );
}

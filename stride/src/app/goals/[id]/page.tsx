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
    <>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left column — Summary card */}
        <div className="lg:col-span-2">
          <div className="bg-paper-100 p-8 card-shadow border border-paper-200 relative overflow-hidden">
            {/* Category stripe */}
            <div className={`absolute left-0 top-0 bottom-0 w-2 bg-${accentColor}`} />

            <div className="pl-4">
              <Badge category={goal.category} className="mb-4" />

              <h1 className="text-headline-md text-primary mb-4">{goal.title}</h1>

              {goal.description && (
                <p className="text-body-lg text-on-surface-variant mb-6">
                  {goal.description}
                </p>
              )}

              <div className="space-y-3 font-mono-label text-label-mono text-ink-600 mb-6">
                <div className="flex items-center gap-3">
                  <MaterialIcon icon="calendar_month" size="sm" className="text-outline" />
                  Created {formatDate(goal.createdAt)}
                </div>
                {goal.targetDate && (
                  <div className="flex items-center gap-3">
                    <MaterialIcon icon="flag" size="sm" className="text-accent-rust" />
                    Target: {formatDate(goal.targetDate)}
                  </div>
                )}
                {goal.completedAt && (
                  <div className="flex items-center gap-3">
                    <MaterialIcon icon="check_circle" size="sm" className="text-stamp-red" />
                    Completed {formatDate(goal.completedAt)}
                  </div>
                )}
              </div>

              <ProgressBar progress={progress} category={goal.category} />

              <p className="font-mono-label text-label-mono text-ink-300 mt-2">
                {milestoneFraction(goal.milestones)} milestones
              </p>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                {goal.status === "active" && (
                  <>
                    <Button variant="primary" onClick={() => completeGoal(goal.id)}>
                      <MaterialIcon icon="done" size="sm" />
                      Mark Complete
                    </Button>
                    <Button variant="ghost" onClick={() => archiveGoal(goal.id)}>
                      <MaterialIcon icon="inventory_2" size="sm" />
                      Archive
                    </Button>
                  </>
                )}
                {(isCompleted || isArchived) && (
                  <Button variant="secondary" onClick={() => reactivateGoal(goal.id)}>
                    <MaterialIcon icon="refresh" size="sm" />
                    Reactivate
                  </Button>
                )}
              </div>
            </div>

            {/* Stamp overlay */}
            {isCompleted && (
              <div className="absolute bottom-8 right-6">
                <Stamp label="DONE" size="lg" />
              </div>
            )}
            {isArchived && (
              <div className="absolute bottom-8 right-6">
                <Stamp label="ARCHIVED" variant="archived" size="md" />
              </div>
            )}
          </div>
        </div>

        {/* Right column — Milestones + Journal Entries */}
        <div className="lg:col-span-3 space-y-12">
          {/* Milestones */}
          <section>
            <h2 className="text-headline-sm text-primary mb-6 pb-2 border-b border-ink-300/30">
              Milestones
            </h2>
            {goal.milestones.length > 0 ? (
              <MilestoneList
                milestones={goal.milestones}
                goalId={goal.id}
                accentColor={accentColor}
              />
            ) : (
              <p className="font-hand text-handwritten text-ink-300 py-8 text-center">
                No milestones yet — break it down into steps.
              </p>
            )}
          </section>

          {/* Linked Journal Entries */}
          {linkedEntries.length > 0 && (
            <section>
              <h2 className="text-headline-sm text-primary mb-6 pb-2 border-b border-ink-300/30">
                Journal Entries
              </h2>
              <div className="space-y-6">
                {linkedEntries.map((entry) => (
                  <JournalEntryCard key={entry.id} entry={entry} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

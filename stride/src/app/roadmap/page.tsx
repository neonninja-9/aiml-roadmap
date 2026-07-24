"use client";


import { PageHeader } from "@/components/layout/PageHeader";
import { Timeline } from "@/components/roadmap/Timeline";
import { TimelineNode } from "@/components/roadmap/TimelineNode";
import { useGoals } from "@/lib/hooks/useGoals";
import { useHydration } from "@/lib/hooks/useHydration";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Goal } from "@/lib/types/goal";

export default function RoadmapPage() {
  const hydrated = useHydration();
  const { activeGoals, completedGoals } = useGoals();

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse space-y-8">
          <div className="h-16 bg-paper-200 rounded-sm w-64" />
          <div className="h-96 bg-paper-aged rounded-sm" />
        </div>
      </>
    );
  }

  // Collect all milestones from active and completed goals
  const allGoals = [...activeGoals, ...completedGoals];
  const allMilestones = allGoals.flatMap((g: Goal) =>
    g.milestones.map((m) => ({
      ...m,
      goalTitle: g.title,
      goalCategory: g.category,
    }))
  );

  // Sort: completed first by date, then incomplete
  const sorted = allMilestones.sort((a, b) => {
    if (a.done && b.done) {
      return new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime();
    }
    if (a.done) return -1;
    if (b.done) return 1;
    if (a.dueDate && b.dueDate) return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    return a.order - b.order;
  });

  return (
    <>
      <PageHeader
        title="Visual Roadmap"
        subtitle="Every milestone on one map."
      />

      {sorted.length > 0 ? (
        <Timeline>
          {sorted.slice(0, 20).map((ms) => (
            <TimelineNode key={ms.id} milestone={ms} />
          ))}
        </Timeline>
      ) : (
        <EmptyState
          message="Your roadmap is empty — add milestones to your goals to see them here."
          icon="map"
        />
      )}
    </>
  );
}

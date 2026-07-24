"use client";

import { useMemo } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArchiveCard } from "@/components/archive/ArchiveCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { useGoals } from "@/lib/hooks/useGoals";
import { useHydration } from "@/lib/hooks/useHydration";
import { getYear } from "@/lib/utils/date";

const CARD_ROTATIONS = [-0.5, 0.3, -0.8, 0.6, -0.2, 0.7];

export default function ArchivePage() {
  const hydrated = useHydration();
  const { completedGoals, archivedGoals } = useGoals();

  const allArchived = useMemo(
    () => [...completedGoals, ...archivedGoals].sort(
      (a, b) => new Date(b.completedAt ?? b.createdAt).getTime() - new Date(a.completedAt ?? a.createdAt).getTime()
    ),
    [completedGoals, archivedGoals]
  );

  // Group by year
  const byYear = useMemo(() => {
    const groups: Record<number, typeof allArchived> = {};
    for (const goal of allArchived) {
      const year = getYear(goal.completedAt ?? goal.createdAt);
      if (!groups[year]) groups[year] = [];
      groups[year].push(goal);
    }
    return Object.entries(groups)
      .sort(([a], [b]) => Number(b) - Number(a))
      .map(([year, goals]) => ({ year: Number(year), goals }));
  }, [allArchived]);

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse space-y-8">
          <div className="h-16 bg-paper-200 rounded-sm w-48" />
          <div className="grid grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 bg-paper-aged rounded-sm" />
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Archive"
        subtitle="Completed and shelved goals — every one a lesson."
      />

      {byYear.length > 0 ? (
        <div className="space-y-16">
          {byYear.map(({ year, goals }) => (
            <section key={year}>
              <h3 className="text-headline-sm text-ink-300 mb-8 font-mono-label">
                {year}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {goals.map((goal, i) => (
                  <div
                    key={goal.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <ArchiveCard
                      goal={goal}
                      rotation={CARD_ROTATIONS[i % CARD_ROTATIONS.length]}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <EmptyState
          message="Nothing in the archive yet — completed goals will appear here."
          icon="inventory_2"
        />
      )}
    </>
  );
}

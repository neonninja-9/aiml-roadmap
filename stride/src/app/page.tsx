"use client";


import { GoalCard } from "@/components/goals/GoalCard";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useGoals } from "@/lib/hooks/useGoals";
import { useHydration } from "@/lib/hooks/useHydration";
import { formatDate } from "@/lib/utils/date";

const CARD_ROTATIONS = [-1, 0.5, -0.5, 1, -0.8, 0.3];

export default function DashboardPage() {
  const hydrated = useHydration();
  const { activeGoals, upcomingMilestones } = useGoals();

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse space-y-12">
          <div className="h-12 bg-paper-200 rounded-sm w-48" />
          <div className="h-64 bg-paper-200 rounded-sm" />
        </div>
      </>
    );
  }

  return (
    <div className="space-y-12">
      <header className="flex flex-col gap-2 mb-8">
        <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary">Dashboard</h1>
        <p className="text-body-lg text-on-surface-variant">
          Today is {formatDate(new Date().toISOString())}
        </p>
      </header>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-headline-sm text-primary flex items-center gap-2">
            <MaterialIcon icon="track_changes" className="text-accent-rust" />
            Active Goals
          </h2>
        </div>
        {activeGoals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeGoals.map((goal, i) => (
              <div key={goal.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                <GoalCard
                  goal={goal}
                  rotation={CARD_ROTATIONS[i % CARD_ROTATIONS.length]}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-body-md text-on-surface-variant">No active goals yet. Create one in the Goals Board.</p>
        )}
      </section>
    </div>
  );
}

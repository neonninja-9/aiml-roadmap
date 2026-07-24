"use client";

import { CorkBoard } from "@/components/wall/CorkBoard";
import { PinnedCard } from "@/components/wall/PinnedCard";
import { useGoals } from "@/lib/hooks/useGoals";
import { useHydration } from "@/lib/hooks/useHydration";
import { EmptyState } from "@/components/ui/EmptyState";

export default function VisionWallPage() {
  const hydrated = useHydration();
  const { pinnedGoals } = useGoals();

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse h-[600px] bg-[#3a3530] rounded-sm" />
      </>
    );
  }

  return (
    <>
      <header className="flex justify-between items-end mb-8">
        <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary">
          Chronicle Journal
        </h2>
      </header>

      {pinnedGoals.length > 0 ? (
        <CorkBoard>
          {pinnedGoals.map((goal) => (
            <PinnedCard key={goal.id} goal={goal} />
          ))}
        </CorkBoard>
      ) : (
        <EmptyState
          message="Pin goals to your vision wall from the goal detail page."
          icon="push_pin"
        />
      )}
    </>
  );
}

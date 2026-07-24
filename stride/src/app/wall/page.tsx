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
    </>
  );
}

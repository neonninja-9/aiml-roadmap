"use client";

import type { Milestone } from "@/lib/types/milestone";
import { MilestoneItem } from "./MilestoneItem";

interface MilestoneListProps {
  milestones: Milestone[];
  goalId: string;
  accentColor?: string;
}

export function MilestoneList({ milestones, goalId, accentColor = "accent-forest" }: MilestoneListProps) {
  const sorted = [...milestones].sort((a, b) => a.order - b.order);

  return (
    <ul className="lined-paper pt-2 space-y-6">
      {sorted.map((milestone) => (
        <MilestoneItem
          key={milestone.id}
          milestone={milestone}
          goalId={goalId}
          accentColor={accentColor}
        />
      ))}
    </ul>
  );
}

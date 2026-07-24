"use client";

import type { Milestone } from "@/lib/types/milestone";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useGoalsStore } from "@/lib/store/goalsStore";

interface MilestoneItemProps {
  milestone: Milestone;
  goalId: string;
  accentColor?: string;
}

export function MilestoneItem({ milestone, goalId, accentColor = "accent-forest" }: MilestoneItemProps) {
  const toggleMilestone = useGoalsStore((s) => s.toggleMilestone);

  return (
    <li className="flex items-start gap-4">
      <button
        className={`mt-1 text-${accentColor} cursor-pointer`}
        onClick={() => toggleMilestone(goalId, milestone.id)}
      >
        <MaterialIcon
          icon={milestone.done ? "check_box" : "check_box_outline_blank"}
          filled={milestone.done}
        />
      </button>
      <div>
        <h3
          className={`font-bold text-primary ${
            milestone.done ? "line-through opacity-70" : ""
          }`}
        >
          {milestone.title}
        </h3>
        {milestone.note && (
          <p className="text-sm text-on-surface-variant opacity-70 mt-1 font-hand text-handwritten">
            {milestone.note}
          </p>
        )}
      </div>
    </li>
  );
}

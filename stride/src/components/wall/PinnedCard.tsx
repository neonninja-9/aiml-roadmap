"use client";

import type { Goal } from "@/lib/types/goal";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { calculateProgress } from "@/lib/utils/progress";
import Link from "next/link";

interface PinnedCardProps {
  goal: Goal;
}

export function PinnedCard({ goal }: PinnedCardProps) {
  const progress = calculateProgress(goal.milestones);
  const pos = goal.wallPosition ?? { x: 10, y: 10, rotation: -1 };
  const categoryColorDirect = getCategoryBg(goal.category);

  return (
    <div
      className="absolute"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transform: `rotate(${pos.rotation}deg)`,
      }}
    >
      {/* Push pin */}
      <div className="push-pin -top-2 left-1/2 -translate-x-1/2" />

      <Link href={`/goals/${goal.id}`}>
        <div className="bg-paper-100 p-6 w-72 border border-paper-200 cursor-pointer hover:scale-105 transition-transform relative">
          {/* Category stripe */}
          <div className={`absolute left-0 top-0 bottom-0 w-2 ${categoryColorDirect}`} />

          <div className="pl-4">
            <Badge category={goal.category} className="mb-3" />
            <h3 className="text-headline-sm text-primary mb-2">
              {goal.title}
            </h3>
            {goal.description && (
              <p className="text-body-md text-on-surface-variant mb-4 line-clamp-2">
                {goal.description}
              </p>
            )}
            <ProgressBar progress={progress} category={goal.category} />
          </div>
        </div>
      </Link>
    </div>
  );
}

function getCategoryBg(category: Goal["category"]): string {
  const map: Record<string, string> = {
    career: "bg-accent-forest",
    health: "bg-accent-teal",
    learning: "bg-accent-mustard",
    personal: "bg-accent-plum",
    finance: "bg-accent-rust",
    custom: "bg-ink-300",
  };
  return map[category] ?? "bg-ink-300";
}

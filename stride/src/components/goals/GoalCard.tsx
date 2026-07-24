"use client";

import Link from "next/link";
import type { Goal } from "@/lib/types/goal";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { calculateProgress } from "@/lib/utils/progress";

interface GoalCardProps {
  goal: Goal;
  rotation?: number;
  withWashiTape?: boolean;
}

export function GoalCard({ goal, rotation = 0, withWashiTape = false }: GoalCardProps) {
  const progress = calculateProgress(goal.milestones);
  const isCompleted = goal.status === "completed";
  const categoryColor = getCategoryColorDirect(goal.category);

  return (
    <Link href={`/goals/${goal.id}`} className="block group">
      <article
        className="relative bg-paper-100 rounded-sm p-6 card-shadow overflow-hidden border border-paper-200 transition-transform duration-300 hover:rotate-0 pl-8"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Category stripe */}
        <div className={`absolute left-0 top-0 bottom-0 w-2 ${categoryColor}`} />

        {/* Washi tape */}
        {withWashiTape && (
          <div className="washi-tape -top-3 left-1/2 -translate-x-1/2 w-20 h-6 -rotate-1" />
        )}

        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <Badge category={goal.category} customLabel={goal.customCategoryLabel} />
          <button
            className="text-outline opacity-50 hover:opacity-100 transition-opacity"
            onClick={(e) => e.preventDefault()}
          >
            <MaterialIcon icon="more_horiz" size="sm" />
          </button>
        </div>

        {/* Title + Description */}
        <h3 className="text-headline-sm text-primary mb-2">{goal.title}</h3>
        {goal.description && (
          <p className="text-body-md text-on-surface-variant mb-6 line-clamp-2">
            {goal.description}
          </p>
        )}

        {/* Progress */}
        <ProgressBar progress={progress} category={goal.category} />

        {/* Done stamp overlay */}
        {isCompleted && (
          <div className="absolute bottom-4 right-4 w-16 h-16 border-3 border-stamp-red rounded-full flex items-center justify-center font-hand text-stamp-red font-bold uppercase tracking-widest text-sm pointer-events-none mix-blend-multiply opacity-80"
            style={{ transform: "rotate(-15deg)", borderWidth: "3px" }}
          >
            DONE
          </div>
        )}
      </article>
    </Link>
  );
}

function getCategoryColorDirect(category: Goal["category"]): string {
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

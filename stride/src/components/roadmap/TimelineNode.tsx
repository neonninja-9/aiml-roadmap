import type { Milestone } from "@/lib/types/milestone";
import type { GoalCategory } from "@/lib/types/goal";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { formatDate } from "@/lib/utils/date";

interface TimelineNodeProps {
  milestone: Milestone & { goalTitle: string; goalCategory: GoalCategory };
}

export function TimelineNode({ milestone }: TimelineNodeProps) {
  const isDone = milestone.done;
  const isCurrent = !isDone && milestone.order === 0; // first incomplete

  const dotColor = isDone
    ? "bg-stamp-red border-stamp-red"
    : isCurrent
      ? "bg-accent-mustard border-accent-mustard"
      : "bg-transparent border-ink-300 border-dashed";

  return (
    <div className="flex items-start gap-6 group">
      {/* Node dot */}
      <div className="relative flex-shrink-0">
        <div
          className={`w-4 h-4 rounded-full border-2 -ml-8 md:-ml-14 mt-1 ${dotColor} transition-colors`}
        />
        {isCurrent && (
          <div className="absolute -inset-2 rounded-full bg-accent-mustard opacity-20 animate-pulse" />
        )}
      </div>

      {/* Content */}
      <div className="bg-paper-100 p-4 card-shadow border border-paper-200 flex-1 max-w-md group-hover:rotate-0 transition-transform" style={{ transform: "rotate(-0.5deg)" }}>
        <div className="flex items-start justify-between mb-2">
          <h4 className={`font-bold text-primary ${isDone ? "line-through opacity-70" : ""}`}>
            {milestone.title}
          </h4>
          {isDone && (
            <MaterialIcon icon="check_circle" filled className="text-stamp-red" size="sm" />
          )}
        </div>

        <p className="text-sm text-on-surface-variant mb-2">
          {milestone.goalTitle}
        </p>

        {milestone.dueDate && (
          <span className="font-mono-label text-label-mono text-accent-rust">
            {formatDate(milestone.dueDate)}
          </span>
        )}

        {milestone.completedAt && (
          <span className="font-mono-label text-label-mono text-ink-300">
            Completed {formatDate(milestone.completedAt)}
          </span>
        )}
      </div>
    </div>
  );
}

import type { Goal } from "@/lib/types/goal";
import { Badge } from "@/components/ui/Badge";
import { Stamp } from "@/components/ui/Stamp";
import { formatDate } from "@/lib/utils/date";
import { calculateProgress } from "@/lib/utils/progress";
import Link from "next/link";

interface ArchiveCardProps {
  goal: Goal;
  rotation?: number;
}

export function ArchiveCard({ goal, rotation = 0 }: ArchiveCardProps) {
  const progress = calculateProgress(goal.milestones);
  const completionDate = goal.completedAt ?? goal.createdAt;

  return (
    <Link href={`/goals/${goal.id}`}>
      <article
        className="relative bg-paper-aged opacity-85 p-6 card-shadow overflow-hidden border border-paper-200 folded-corner hover:opacity-100 transition-opacity pl-8"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Category stripe */}
        <div className={`absolute left-0 top-0 bottom-0 w-2 bg-ink-300 opacity-50`} />

        <div className="flex justify-between items-start mb-3">
          <Badge category={goal.category} />
          <span className="font-mono-label text-label-mono text-ink-300">
            {formatDate(completionDate)}
          </span>
        </div>

        <h3 className="text-headline-sm text-primary mb-2 opacity-80">
          {goal.title}
        </h3>

        {goal.description && (
          <p className="text-body-md text-on-surface-variant mb-4 line-clamp-2 opacity-70">
            {goal.description}
          </p>
        )}

        <div className="flex items-center gap-2 font-mono-label text-label-mono text-ink-300">
          <span>{progress}% complete</span>
          <span>·</span>
          <span>{goal.milestones.filter((m) => m.done).length}/{goal.milestones.length} milestones</span>
        </div>

        {/* Stamp overlay */}
        <div className="absolute bottom-4 right-4">
          <Stamp
            label={goal.status === "completed" ? "DONE" : "ARCHIVED"}
            variant={goal.status === "completed" ? "done" : "archived"}
            size="sm"
          />
        </div>
      </article>
    </Link>
  );
}

import type { JournalEntry as JournalEntryType } from "@/lib/types/journal";
import { WavyDivider } from "@/components/ui/WavyDivider";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { formatDateLong } from "@/lib/utils/date";
import { useGoalsStore } from "@/lib/store/goalsStore";

interface JournalEntryProps {
  entry: JournalEntryType;
  rotation?: number;
  className?: string;
}

const MOOD_STYLES: Record<string, string> = {
  great: "stamp-mood-great",
  good: "stamp-mood-good",
  neutral: "stamp-mood-neutral",
  hard: "stamp-mood-hard",
};

export function JournalEntryCard({ entry, rotation = 0, className = "" }: JournalEntryProps) {
  const goals = useGoalsStore((s) => s.goals);
  const linkedGoal = entry.goalId ? goals.find((g) => g.id === entry.goalId) : null;

  return (
    <article
      className={`bg-paper-100 p-8 md:p-12 paper-shadow relative ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Mood stamp */}
      {entry.mood && (
        <div
          className={`absolute top-6 right-6 w-16 h-16 stamp-mood ${MOOD_STYLES[entry.mood]}`}
        >
          {entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}
        </div>
      )}

      {/* Header */}
      <header className="mb-6">
        <time className="font-mono-label text-label-mono text-ink-300 block mb-2">
          {formatDateLong(entry.createdAt)}
        </time>
        {linkedGoal && (
          <span className="inline-flex items-center gap-2 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full font-mono-label text-[12px]">
            <MaterialIcon icon="flag" size="sm" />
            Related to: {linkedGoal.title}
          </span>
        )}
      </header>

      {/* Body */}
      <div className="text-body-lg text-primary space-y-4 leading-relaxed">
        {entry.content.split("\n\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <WavyDivider className="mt-8" />
    </article>
  );
}

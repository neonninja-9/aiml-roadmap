import type { GoalCategory } from "@/lib/types/goal";
import { getCategoryColor, getCategoryLabel } from "@/lib/utils/category";

interface BadgeProps {
  category: GoalCategory;
  customLabel?: string;
  className?: string;
}

export function Badge({ category, customLabel, className = "" }: BadgeProps) {
  const color = getCategoryColor(category);
  const label = getCategoryLabel(category, customLabel);

  return (
    <span
      className={`inline-block px-2 py-1 rounded-full font-mono-label text-[10px] uppercase tracking-wider bg-${color}/10 text-${color} ${className}`}
    >
      {label}
    </span>
  );
}

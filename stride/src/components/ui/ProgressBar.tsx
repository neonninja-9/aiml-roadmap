import type { GoalCategory } from "@/lib/types/goal";
import { getCategoryColor } from "@/lib/utils/category";

interface ProgressBarProps {
  progress: number; // 0-100
  category?: GoalCategory;
  className?: string;
}

/** Hand-drawn SVG progress bar with wavy fill */
export function ProgressBar({ progress, category = "career", className = "" }: ProgressBarProps) {
  const color = getCategoryColor(category);
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between font-mono-label text-label-mono text-xs text-on-surface-variant">
        <span>Progress</span>
        <span>{clampedProgress}%</span>
      </div>
      <svg
        className="w-full h-2"
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
      >
        {/* Background track */}
        <path
          d="M0,4 Q25,0 50,4 T100,4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-outline-variant"
        />
        {/* Progress fill */}
        {clampedProgress > 0 && (
          <path
            d={`M0,4 Q${clampedProgress * 0.25},0 ${clampedProgress * 0.5},4 T${clampedProgress},4`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={`text-${color}`}
          />
        )}
      </svg>
    </div>
  );
}

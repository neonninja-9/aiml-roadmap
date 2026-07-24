import type { GoalCategory } from "@/lib/types/goal";

export const CATEGORY_COLORS: Record<GoalCategory, string> = {
  career: "accent-forest",
  health: "accent-teal",
  learning: "accent-mustard",
  personal: "accent-plum",
  finance: "accent-rust",
  custom: "ink-300",
};

export const CATEGORY_LABELS: Record<GoalCategory, string> = {
  career: "Career",
  health: "Health",
  learning: "Learning",
  personal: "Personal",
  finance: "Finance",
  custom: "Custom",
};

/** Get the Tailwind color class for a category */
export function getCategoryColor(category: GoalCategory): string {
  return CATEGORY_COLORS[category] ?? "ink-300";
}

/** Get display label for a category */
export function getCategoryLabel(category: GoalCategory, customLabel?: string): string {
  if (category === "custom" && customLabel) return customLabel;
  return CATEGORY_LABELS[category] ?? "Custom";
}

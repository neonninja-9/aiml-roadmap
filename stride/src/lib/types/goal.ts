export type GoalStatus = "active" | "paused" | "completed" | "archived";
export type GoalCategory = "career" | "health" | "learning" | "personal" | "finance" | "custom";

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: GoalCategory;
  customCategoryLabel?: string;
  status: GoalStatus;
  priority: "low" | "medium" | "high";
  targetDate?: string; // ISO date
  createdAt: string;
  completedAt?: string;
  milestones: import("./milestone").Milestone[];
  color?: string; // overrides category default accent
  pinnedOnWall?: boolean;
  wallPosition?: { x: number; y: number; rotation: number };
}

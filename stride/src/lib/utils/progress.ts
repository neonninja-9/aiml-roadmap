import type { Milestone } from "@/lib/types/milestone";

/** Calculate progress percentage from milestones (0-100) */
export function calculateProgress(milestones: Milestone[]): number {
  if (milestones.length === 0) return 0;
  const done = milestones.filter((m) => m.done).length;
  return Math.round((done / milestones.length) * 100);
}

/** Get milestone completion as "3/5" string */
export function milestoneFraction(milestones: Milestone[]): string {
  const done = milestones.filter((m) => m.done).length;
  return `${done}/${milestones.length}`;
}

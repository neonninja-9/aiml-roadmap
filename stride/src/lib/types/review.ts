export interface ReviewEntry {
  id: string;
  type: "weekly" | "monthly";
  createdAt: string;
  periodStart: string;
  periodEnd: string;
  progress: {
    milestonesCompleted: number;
    notes: string;
  };
  friction: {
    roadblock: string;
    energyDrain: string;
  };
  intention: {
    objectives: string[];
  };
}

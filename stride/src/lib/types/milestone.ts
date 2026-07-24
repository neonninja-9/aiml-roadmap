export interface Milestone {
  id: string;
  goalId: string;
  title: string;
  done: boolean;
  dueDate?: string;
  order: number;
  completedAt?: string;
  note?: string;
}

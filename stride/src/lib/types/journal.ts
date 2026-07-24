export type Mood = "great" | "good" | "neutral" | "hard";

export interface JournalEntry {
  id: string;
  goalId?: string; // optional link to a goal
  content: string;
  mood?: Mood;
  createdAt: string;
}

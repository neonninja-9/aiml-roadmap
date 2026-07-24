import type { Goal } from "@/lib/types/goal";
import type { JournalEntry } from "@/lib/types/journal";

interface AppData {
  version: number;
  exportedAt: string;
  goals: Goal[];
  journal: JournalEntry[];
}

/** Export all app data as a JSON blob */
export function exportData(goals: Goal[], journal: JournalEntry[]): string {
  const data: AppData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    goals,
    journal,
  };
  return JSON.stringify(data, null, 2);
}

/** Download a JSON string as a file */
export function downloadJson(jsonString: string, filename: string): void {
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** Parse imported JSON and return app data */
export function parseImportData(jsonString: string): AppData | null {
  try {
    const data = JSON.parse(jsonString) as AppData;
    if (!data.version || !Array.isArray(data.goals) || !Array.isArray(data.journal)) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

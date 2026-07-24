"use client";


import { PageHeader } from "@/components/layout/PageHeader";
import { JournalEntryCard } from "@/components/journal/JournalEntryCard";
import { JournalForm } from "@/components/journal/JournalForm";
import { Button } from "@/components/ui/Button";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { EmptyState } from "@/components/ui/EmptyState";
import { useJournalStore } from "@/lib/store/journalStore";
import { useUIStore } from "@/lib/store/uiStore";
import { useHydration } from "@/lib/hooks/useHydration";

const ENTRY_ROTATIONS = [0.5, -0.3, 0.8, -0.6, 0.2, -0.4];

export default function JournalPage() {
  const hydrated = useHydration();
  const entries = useJournalStore((s) => s.entries);
  const openJournalForm = useUIStore((s) => s.openJournalForm);

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse space-y-8">
          <div className="h-16 bg-paper-200 rounded-sm w-48" />
          <div className="h-64 bg-paper-200 rounded-sm" />
        </div>
      </>
    );
  }

  const sorted = [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    </>
  );
}

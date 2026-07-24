"use client";

import { useState, useRef } from "react";

import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { Button } from "@/components/ui/Button";
import { useGoalsStore } from "@/lib/store/goalsStore";
import { useJournalStore } from "@/lib/store/journalStore";
import { useHydration } from "@/lib/hooks/useHydration";
import { exportData, downloadJson, parseImportData } from "@/lib/utils/exportImport";

export default function SettingsPage() {
  const hydrated = useHydration();
  const goals = useGoalsStore((s) => s.goals);
  const importGoals = useGoalsStore((s) => s.importGoals);
  const clearGoals = useGoalsStore((s) => s.clearAll);
  const journalEntries = useJournalStore((s) => s.entries);
  const importEntries = useJournalStore((s) => s.importEntries);
  const clearJournal = useJournalStore((s) => s.clearAll);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [journalName, setJournalName] = useState("Chronicle");
  const [ownerName, setOwnerName] = useState("Alex");
  const [saved, setSaved] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  const handleExport = () => {
    const json = exportData(goals, journalEntries);
    downloadJson(json, `chronicle-backup-${new Date().toISOString().slice(0, 10)}.json`);
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const data = parseImportData(text);
      if (data) {
        importGoals(data.goals);
        importEntries(data.journal);
        alert("Data imported successfully!");
      } else {
        alert("Invalid backup file format.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    if (!resetConfirm) {
      setResetConfirm(true);
      return;
    }
    clearGoals();
    clearJournal();
    setResetConfirm(false);
    alert("All data has been erased.");
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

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

  return (
    </>
  );
}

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
    <>
      {/* Page Header */}
      <header className="flex flex-col gap-2 relative mb-12">
        <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary">Settings</h1>
        <p className="text-body-lg text-on-surface-variant">
          Configure your journal experience and manage your data.
        </p>
        {/* Handwritten decorative note */}
        <div className="absolute top-0 right-0 md:-right-12 lg:-right-32 rotate-[4deg] text-accent-rust opacity-80 hidden md:block max-w-[150px]">
          <span className="font-hand text-handwritten">Make it yours.</span>
          <svg className="w-12 h-6 mt-1 text-accent-rust fill-none stroke-current stroke-2" viewBox="0 0 100 20">
            <path d="M5,15 Q30,5 50,15 T95,5" strokeLinecap="round" />
          </svg>
        </div>
      </header>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Column 1: Personalization & Appearance */}
        <div className="md:col-span-7 flex flex-col gap-8">
          {/* Personalization Card */}
          <section className="bg-paper-100 p-6 md:p-8 rounded-lg border border-ink-300/40 paper-shadow -rotate-[0.5deg] transition-transform hover:rotate-0 duration-300 relative">
            <div className="flex items-center gap-3 mb-6">
              <MaterialIcon icon="person" filled className="text-accent-teal" />
              <h2 className="text-headline-md text-primary">Personalization</h2>
            </div>

            <div className="flex flex-col gap-6">
              {/* Avatar */}
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-paper-200 border border-ink-300 flex items-center justify-center overflow-hidden relative group cursor-pointer">
                  <MaterialIcon icon="person" className="text-ink-300" size="xl" />
                  <div className="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <MaterialIcon icon="photo_camera" className="text-white" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-mono-label text-label-mono text-on-surface">Profile Picture</span>
                  <button className="text-left text-body-md text-accent-forest hover:text-primary transition-colors underline underline-offset-4 decoration-ink-300 hover:decoration-primary">
                    Upload new image
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="flex flex-col gap-4 mt-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="journal-name" className="font-mono-label text-label-mono text-on-surface-variant">
                    Journal Name
                  </label>
                  <input
                    id="journal-name"
                    type="text"
                    className="lined-input text-headline-sm text-primary w-full bg-transparent"
                    value={journalName}
                    onChange={(e) => setJournalName(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1 mt-2">
                  <label htmlFor="owner-name" className="font-mono-label text-label-mono text-on-surface-variant">
                    Owner&apos;s Name
                  </label>
                  <input
                    id="owner-name"
                    type="text"
                    className="lined-input text-body-lg text-primary w-full bg-transparent"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                  />
                </div>
              </div>

              <Button className="self-start" onClick={handleSave}>
                {saved ? "Saved ✓" : "Save Details"}
              </Button>
            </div>
          </section>

          {/* Appearance Card */}
          <section className="bg-paper-100 p-6 md:p-8 rounded-lg border border-ink-300/40 paper-shadow rotate-[-1deg] transition-transform hover:rotate-0 duration-300 relative">
            <div className="flex items-center gap-3 mb-6">
              <MaterialIcon icon="palette" filled className="text-accent-mustard" />
              <h2 className="text-headline-md text-primary">Appearance</h2>
            </div>
            <p className="text-body-md text-on-surface-variant mb-6">
              Set the lighting for your journal environment.
            </p>

            {/* Light mode — active */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 bg-paper-50/50 rounded border border-ink-300/20">
              <div className="flex flex-col">
                <span className="text-body-lg text-primary font-medium">Daylight Paper</span>
                <span className="text-body-md text-on-surface-variant text-sm">Light mode (Active)</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <MaterialIcon icon="check" className="text-paper-50" size="sm" />
              </div>
            </div>

            {/* Dark mode — coming soon */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 rounded opacity-50 mt-2 border border-transparent">
              <div className="flex flex-col">
                <span className="text-body-lg text-primary">Desk Lamp</span>
                <span className="text-body-md text-on-surface-variant text-sm">Dark mode</span>
              </div>
              <span className="font-mono-label text-label-mono text-xs uppercase tracking-wider text-on-surface-variant px-2 py-1 bg-paper-200 rounded-sm">
                Coming Soon
              </span>
            </div>
          </section>
        </div>

        {/* Column 2: Data & About */}
        <div className="md:col-span-5 flex flex-col gap-8 relative">
          {/* Data Card */}
          <section className="bg-paper-100 p-6 rounded-lg border border-ink-300/40 paper-shadow rotate-[0.5deg] transition-transform hover:rotate-0 duration-300 relative">
            <div className="flex items-center gap-3 mb-6">
              <MaterialIcon icon="folder_managed" filled className="text-accent-forest" />
              <h2 className="text-headline-md text-primary">Data</h2>
            </div>
            <p className="text-body-md text-on-surface-variant mb-6">
              Your journal is local-first. You control where it lives.
            </p>

            <div className="flex flex-col gap-4">
              {/* Export */}
              <button
                className="w-full flex items-center justify-between p-4 border border-ink-300 rounded hover:bg-paper-50 transition-colors group cursor-pointer"
                onClick={handleExport}
              >
                <div className="flex items-center gap-3">
                  <MaterialIcon icon="download" className="text-on-surface-variant group-hover:text-primary transition-colors" />
                  <span className="text-body-md text-primary font-medium">Export Journal</span>
                </div>
                <span className="font-mono-label text-label-mono text-xs text-on-surface-variant">.JSON</span>
              </button>

              {/* Import */}
              <button
                className="w-full flex items-center justify-between p-4 border border-ink-300 rounded hover:bg-paper-50 transition-colors group cursor-pointer"
                onClick={handleImport}
              >
                <div className="flex items-center gap-3">
                  <MaterialIcon icon="upload" className="text-on-surface-variant group-hover:text-primary transition-colors" />
                  <span className="text-body-md text-primary font-medium">Import Data</span>
                </div>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>

            {/* Handwritten note */}
            <div className="absolute -right-10 top-1/2 rotate-[-8deg] text-accent-forest opacity-80 hidden lg:block w-[140px]">
              <svg className="w-8 h-8 mb-1 ml-4 text-accent-forest fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path d="M5,12 Q12,20 19,12" strokeLinecap="round" />
                <path d="M15,16 L19,12 L15,8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-hand text-handwritten leading-tight block">
                Everything stays on your device.
              </span>
            </div>
          </section>

          {/* About / Danger Zone Card */}
          <section className="bg-paper-100 p-6 rounded-lg border border-ink-300/40 paper-shadow relative overflow-hidden mt-4">
            <div className="mt-2 flex flex-col gap-6">
              <div className="flex flex-col gap-1 pb-4 border-b border-ink-300/30">
                <h3 className="text-headline-sm text-primary">About Chronicle</h3>
                <p className="font-mono-label text-label-mono text-on-surface-variant">
                  Version 1.0.4 (Build 42)
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h4 className="font-mono-label text-label-mono text-error uppercase tracking-widest">
                  Danger Zone
                </h4>
                <p className="text-body-md text-on-surface-variant text-sm">
                  This action cannot be undone. All local entries will be erased.
                </p>
                <button
                  className={`mt-2 flex items-center justify-center gap-2 w-full py-3 border-2 rounded font-mono-label text-label-mono uppercase tracking-widest transition-colors cursor-pointer ${
                    resetConfirm
                      ? "border-error bg-error text-on-error hover:bg-error/90"
                      : "border-error text-error hover:bg-error/10"
                  }`}
                  onClick={handleReset}
                >
                  <MaterialIcon icon="delete_forever" size="sm" />
                  {resetConfirm ? "Confirm Reset — Are you sure?" : "Reset All Data"}
                </button>
                {resetConfirm && (
                  <button
                    className="text-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    onClick={() => setResetConfirm(false)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

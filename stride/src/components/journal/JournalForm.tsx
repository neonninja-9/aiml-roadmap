"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useJournalStore } from "@/lib/store/journalStore";
import { useGoalsStore } from "@/lib/store/goalsStore";
import { useUIStore } from "@/lib/store/uiStore";
import type { Mood } from "@/lib/types/journal";

const MOODS: { value: Mood; label: string; emoji: string }[] = [
  { value: "great", label: "Great", emoji: "🌟" },
  { value: "good", label: "Good", emoji: "☀️" },
  { value: "neutral", label: "Neutral", emoji: "☁️" },
  { value: "hard", label: "Hard", emoji: "🌧️" },
];

export function JournalForm() {
  const activeModal = useUIStore((s) => s.activeModal);
  const closeModal = useUIStore((s) => s.closeModal);
  const addEntry = useJournalStore((s) => s.addEntry);
  const activeGoals = useGoalsStore((s) => s.goals.filter((g) => g.status === "active"));

  const [content, setContent] = useState("");
  const [mood, setMood] = useState<Mood | undefined>();
  const [goalId, setGoalId] = useState<string>("");

  const isOpen = activeModal === "journalForm";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    addEntry(content, mood, goalId || undefined);
    setContent("");
    setMood(undefined);
    setGoalId("");
    closeModal();
  };

  return (
    <Modal open={isOpen} onClose={closeModal} title="New Journal Entry">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Textarea
          id="journal-content"
          label="What's on your mind?"
          placeholder="Write your thoughts, progress, reflections..."
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        {/* Mood selector */}
        <div>
          <label className="block font-mono-label text-label-mono text-primary mb-3">
            How are you feeling?
          </label>
          <div className="flex gap-3">
            {MOODS.map((m) => (
              <button
                key={m.value}
                type="button"
                className={`px-4 py-2 rounded-lg border-2 transition-all cursor-pointer ${
                  mood === m.value
                    ? "border-primary bg-paper-200 font-bold"
                    : "border-outline-variant hover:border-primary"
                }`}
                onClick={() => setMood(mood === m.value ? undefined : m.value)}
              >
                <span className="text-lg mr-1">{m.emoji}</span>
                <span className="text-sm">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Goal link */}
        <div>
          <label htmlFor="journal-goal" className="block font-mono-label text-label-mono text-primary mb-2">
            Link to Goal (optional)
          </label>
          <select
            id="journal-goal"
            className="w-full lined-input text-body-md text-primary bg-transparent"
            value={goalId}
            onChange={(e) => setGoalId(e.target.value)}
          >
            <option value="">None</option>
            {activeGoals.map((g) => (
              <option key={g.id} value={g.id}>{g.title}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <Button variant="secondary" type="button" onClick={closeModal}>
            Cancel
          </Button>
          <Button type="submit">Save Entry</Button>
        </div>
      </form>
    </Modal>
  );
}

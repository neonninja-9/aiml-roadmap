"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useGoalsStore } from "@/lib/store/goalsStore";
import { useUIStore } from "@/lib/store/uiStore";
import type { GoalCategory } from "@/lib/types/goal";

const CATEGORIES: { value: GoalCategory; label: string }[] = [
  { value: "career", label: "Career" },
  { value: "health", label: "Health" },
  { value: "learning", label: "Learning" },
  { value: "personal", label: "Personal" },
  { value: "finance", label: "Finance" },
  { value: "custom", label: "Custom" },
];

const PRIORITIES = [
  { value: "low" as const, label: "Low" },
  { value: "medium" as const, label: "Medium" },
  { value: "high" as const, label: "High" },
];

export function GoalForm() {
  const activeModal = useUIStore((s) => s.activeModal);
  const editingGoalId = useUIStore((s) => s.editingGoalId);
  const closeModal = useUIStore((s) => s.closeModal);
  const addGoal = useGoalsStore((s) => s.addGoal);
  const updateGoal = useGoalsStore((s) => s.updateGoal);
  const goals = useGoalsStore((s) => s.goals);

  const editingGoal = editingGoalId ? goals.find((g) => g.id === editingGoalId) : null;

  const [title, setTitle] = useState(editingGoal?.title ?? "");
  const [description, setDescription] = useState(editingGoal?.description ?? "");
  const [category, setCategory] = useState<GoalCategory>(editingGoal?.category ?? "personal");
  const [priority, setPriority] = useState<"low" | "medium" | "high">(editingGoal?.priority ?? "medium");
  const [targetDate, setTargetDate] = useState(editingGoal?.targetDate ?? "");

  const isOpen = activeModal === "goalForm";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingGoal) {
      updateGoal(editingGoal.id, { title, description, category, priority, targetDate: targetDate || undefined });
    } else {
      addGoal({
        title,
        description,
        category,
        priority,
        status: "active",
        targetDate: targetDate || undefined,
      });
    }

    setTitle("");
    setDescription("");
    setCategory("personal");
    setPriority("medium");
    setTargetDate("");
    closeModal();
  };

  return (
    <Modal
      open={isOpen}
      onClose={() => {
        setTitle("");
        setDescription("");
        closeModal();
      }}
      title={editingGoal ? "Edit Goal" : "New Goal"}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="goal-title"
          label="Title"
          placeholder="What do you want to achieve?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Textarea
          id="goal-description"
          label="Description"
          placeholder="Describe your goal in more detail..."
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label htmlFor="goal-category" className="block font-mono-label text-label-mono text-primary mb-2">
              Category
            </label>
            <select
              id="goal-category"
              className="w-full lined-input text-body-md text-primary bg-transparent"
              value={category}
              onChange={(e) => setCategory(e.target.value as GoalCategory)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="goal-priority" className="block font-mono-label text-label-mono text-primary mb-2">
              Priority
            </label>
            <select
              id="goal-priority"
              className="w-full lined-input text-body-md text-primary bg-transparent"
              value={priority}
              onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
            >
              {PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>
        </div>

        <Input
          id="goal-target-date"
          label="Target Date"
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
        />

        <div className="flex justify-end gap-4 pt-4">
          <Button variant="secondary" type="button" onClick={closeModal}>
            Cancel
          </Button>
          <Button type="submit">
            {editingGoal ? "Save Changes" : "Create Goal"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

"use client";

import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useUIStore } from "@/lib/store/uiStore";

export function QuickAddCard() {
  const openGoalForm = useUIStore((s) => s.openGoalForm);

  return (
    <article
      className="relative bg-transparent border-2 border-dashed border-ink-300 p-6 rounded-sm flex flex-col items-center justify-center text-center min-h-[200px] hover:bg-paper-100 transition-colors cursor-pointer group"
      onClick={() => openGoalForm()}
    >
      <MaterialIcon
        icon="add_circle"
        className="text-ink-300 mb-2 group-hover:scale-110 transition-transform"
        size="xl"
      />
      <p className="font-hand text-handwritten text-ink-300 group-hover:text-primary transition-colors">
        Jot down a new goal...
      </p>
    </article>
  );
}

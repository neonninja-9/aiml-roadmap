"use client";


import { PageHeader } from "@/components/layout/PageHeader";
import { GoalCard } from "@/components/goals/GoalCard";
import { QuickAddCard } from "@/components/goals/QuickAddCard";
import { Button } from "@/components/ui/Button";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useGoals } from "@/lib/hooks/useGoals";
import { useHydration } from "@/lib/hooks/useHydration";
import { useUIStore } from "@/lib/store/uiStore";

const CARD_ROTATIONS = [0.5, -0.8, 1, -0.5, 0.8, -1];

export default function GoalsBoardPage() {
  const hydrated = useHydration();
  const { activeGoals } = useGoals();
  const openGoalForm = useUIStore((s) => s.openGoalForm);

  if (!hydrated) {
    return (
      <>
        <div className="animate-pulse space-y-8">
          <div className="h-16 bg-paper-200 rounded-sm w-64" />
          <div className="grid grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-paper-200 rounded-sm" />
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
      </div>
    </>
  );
}

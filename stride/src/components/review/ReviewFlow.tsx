"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useGoals } from "@/lib/hooks/useGoals";

const STEPS = [
  { id: 1, label: "Progress" },
  { id: 2, label: "Friction" },
  { id: 3, label: "Intention" },
];

export function ReviewFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [friction1, setFriction1] = useState("");
  const [friction2, setFriction2] = useState("");
  const [objective1, setObjective1] = useState("");
  const [objective2, setObjective2] = useState("");
  const { activeGoals, completedGoals } = useGoals();

  const milestonesCompleted = activeGoals.reduce(
    (acc, g) => acc + g.milestones.filter((m) => m.done).length,
    0
  );

  return (
    <div className="flex flex-col items-center justify-center w-full px-gutter md:px-margin-desktop py-section-gap-md max-w-[1180px] mx-auto min-h-screen">
      {/* Progress Indicator */}
      <div className="w-full max-w-3xl mb-12 flex items-center justify-between relative">
        <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant -z-10 -translate-y-1/2" />
        {STEPS.map((step) => (
          <div key={step.id} className="flex flex-col items-center gap-2 bg-paper-50 px-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-mono-label text-label-mono border-2 transition-colors ${
                step.id <= currentStep
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-paper-50 text-outline border-outline"
              }`}
            >
              {step.id < currentStep ? (
                <MaterialIcon icon="check" size="sm" />
              ) : (
                step.id
              )}
            </div>
            <span
              className={`font-mono-label text-label-mono ${
                step.id <= currentStep ? "text-primary" : "text-outline"
              }`}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Progress */}
      {currentStep === 1 && (
        <div className="animate-step-in w-full max-w-3xl">
          <div className="bg-paper-100 p-8 md:p-12 card-shadow border border-paper-200 relative" style={{ transform: "rotate(-0.5deg)" }}>
            <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
              What moved <span className="wavy-underline">forward?</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-10">
              Reviewing your progress across all active goals.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="border-l-4 border-accent-mustard bg-paper-50 p-6 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono-label text-label-mono text-on-surface-variant uppercase tracking-wider">
                    Milestones Met
                  </span>
                  <MaterialIcon icon="task_alt" className="text-outline" />
                </div>
                <div className="font-mono-label text-[48px] leading-none text-primary font-bold">
                  {milestonesCompleted}
                </div>
                <p className="font-hand text-handwritten text-secondary mt-2">
                  Solid progress on your goals.
                </p>
              </div>

              <div className="border-l-4 border-accent-teal bg-paper-50 p-6 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono-label text-label-mono text-on-surface-variant uppercase tracking-wider">
                    Active Goals
                  </span>
                  <MaterialIcon icon="flag" className="text-outline" />
                </div>
                <div className="font-mono-label text-[48px] leading-none text-primary font-bold">
                  {activeGoals.length}
                </div>
                <p className="font-hand text-handwritten text-secondary mt-2">
                  Keep the momentum going.
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setCurrentStep(2)}>
                Next Sheet
                <MaterialIcon icon="arrow_forward" size="sm" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Friction */}
      {currentStep === 2 && (
        <div className="animate-step-in w-full max-w-3xl">
          <div className="bg-paper-100 p-8 md:p-12 card-shadow border border-paper-200 relative" style={{ transform: "rotate(0.5deg)" }}>
            <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
              What&apos;s feeling <span className="wavy-underline" style={{ textDecorationColor: "var(--color-accent-rust)" }}>stuck?</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-10">
              Identify the friction points hindering momentum.
            </p>

            <div className="space-y-8">
              <div>
                <label className="flex items-center gap-2 font-mono-label text-label-mono text-primary mb-2">
                  <MaterialIcon icon="warning" className="text-accent-rust" size="sm" />
                  Major Roadblock
                </label>
                <Textarea
                  placeholder="E.g., Waiting on external approval for the design assets..."
                  rows={3}
                  value={friction1}
                  onChange={(e) => setFriction1(e.target.value)}
                />
              </div>
              <div>
                <label className="flex items-center gap-2 font-mono-label text-label-mono text-primary mb-2">
                  <MaterialIcon icon="trending_down" className="text-outline" size="sm" />
                  Energy Drain
                </label>
                <Textarea
                  placeholder="E.g., Too many context switches on Tuesday..."
                  rows={2}
                  value={friction2}
                  onChange={(e) => setFriction2(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between mt-12">
              <Button variant="secondary" onClick={() => setCurrentStep(1)}>
                <MaterialIcon icon="arrow_back" size="sm" />
                Previous
              </Button>
              <Button onClick={() => setCurrentStep(3)}>
                Next Sheet
                <MaterialIcon icon="arrow_forward" size="sm" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Intention */}
      {currentStep === 3 && (
        <div className="animate-step-in w-full max-w-3xl">
          <div className="bg-paper-100 p-8 md:p-12 card-shadow border border-paper-200 relative" style={{ transform: "rotate(-0.2deg)" }}>
            <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
              Set the <span className="wavy-underline" style={{ textDecorationColor: "var(--color-accent-teal)" }}>Intention</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-10">
              Define clear focus areas for the upcoming week.
            </p>

            <div className="bg-paper-50 p-6 border-l-4 border-accent-teal mb-8">
              <p className="font-hand text-handwritten text-primary">
                &quot;Clarity precedes success.&quot;
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 border-b border-ink-300 pb-2">
                <MaterialIcon icon="check_box_outline_blank" className="text-outline cursor-pointer hover:text-primary" />
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-primary placeholder:text-outline p-0"
                  placeholder="Primary objective for next week..."
                  value={objective1}
                  onChange={(e) => setObjective1(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-4 border-b border-ink-300 pb-2">
                <MaterialIcon icon="check_box_outline_blank" className="text-outline cursor-pointer hover:text-primary" />
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-primary placeholder:text-outline p-0"
                  placeholder="Secondary objective..."
                  value={objective2}
                  onChange={(e) => setObjective2(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between mt-12">
              <Button variant="secondary" onClick={() => setCurrentStep(2)}>
                <MaterialIcon icon="arrow_back" size="sm" />
                Previous
              </Button>
              <Button onClick={() => setCurrentStep(1)}>
                Complete Review
                <MaterialIcon icon="done_all" size="sm" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

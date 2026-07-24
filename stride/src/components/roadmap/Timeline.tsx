"use client";

import type { ReactNode } from "react";

interface TimelineProps {
  children: ReactNode;
}

/** Aged-paper canvas for the Visual Roadmap page with a central dotted line */
export function Timeline({ children }: TimelineProps) {
  return (
    <div className="relative bg-paper-aged p-8 md:p-16 min-h-[600px] deckled-edge border border-paper-200">
      {/* Central dotted line */}
      <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px border-l-2 border-dashed border-ink-300 opacity-50" />

      <div className="relative ml-6 md:ml-12 space-y-12">
        {children}
      </div>
    </div>
  );
}

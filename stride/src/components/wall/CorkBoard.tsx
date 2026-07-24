"use client";

import type { ReactNode } from "react";

interface CorkBoardProps {
  children: ReactNode;
}

/** Dark corkboard canvas for the Vision Wall — provides the dark noise-textured background */
export function CorkBoard({ children }: CorkBoardProps) {
  return (
    <div className="relative bg-[#3a3530] min-h-[calc(100vh-120px)] w-full overflow-hidden p-8 md:p-12">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15 z-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-20">{children}</div>
    </div>
  );
}

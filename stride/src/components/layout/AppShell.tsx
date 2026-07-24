"use client";

import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileHeader } from "./MobileHeader";
import { MobileBottomNav } from "./MobileBottomNav";
import { GoalForm } from "@/components/goals/GoalForm";

interface AppShellProps {
  children: ReactNode;
}

/** Main app shell wrapping sidebar + mobile nav + main content. Used by all pages except /review. */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <MobileHeader />

      <main className="flex-1 md:ml-64 w-full max-w-[1180px] mx-auto px-4 md:px-margin-desktop py-20 md:py-margin-desktop pb-24 md:pb-margin-desktop">
        {children}
      </main>

      <MobileBottomNav />
      <GoalForm />
    </div>
  );
}

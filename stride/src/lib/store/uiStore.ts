"use client";

import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  activeModal: "goalForm" | "journalForm" | null;
  editingGoalId: string | null;

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  openGoalForm: (goalId?: string) => void;
  openJournalForm: () => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  sidebarOpen: false,
  activeModal: null,
  editingGoalId: null,

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  openGoalForm: (goalId) => set({ activeModal: "goalForm", editingGoalId: goalId ?? null }),
  openJournalForm: () => set({ activeModal: "journalForm" }),
  closeModal: () => set({ activeModal: null, editingGoalId: null }),
}));

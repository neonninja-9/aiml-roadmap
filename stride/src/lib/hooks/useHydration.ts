"use client";

import { useState, useEffect } from "react";

/**
 * SSR hydration guard for Zustand persisted stores.
 * Returns false on the server/first render, true once hydrated.
 * Use to prevent flash of empty/default state.
 */
export function useHydration(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}

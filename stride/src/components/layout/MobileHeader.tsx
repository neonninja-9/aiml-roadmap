"use client";

import Link from "next/link";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

export function MobileHeader() {
  return (
    <header className="md:hidden flex justify-between items-center w-full px-4 py-base bg-paper-50 sticky top-0 z-50 border-b border-ink-300/10">
      <h1 className="text-headline-md font-bold text-primary">Chronicle Journal</h1>
      <div className="flex gap-4">
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <MaterialIcon icon="search" />
        </button>
        <Link href="/about" className="text-on-surface-variant hover:text-primary transition-colors flex items-center">
          <MaterialIcon icon="face" />
        </Link>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <MaterialIcon icon="notifications" />
        </button>
      </div>
    </header>
  );
}

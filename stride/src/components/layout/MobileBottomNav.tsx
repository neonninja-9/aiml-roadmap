"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useUIStore } from "@/lib/store/uiStore";

const NAV_ITEMS = [
  { href: "/", icon: "dashboard", label: "Dashboard" },
  { href: "/roadmap", icon: "timeline", label: "Roadmap" },
  { href: "/goals", icon: "assignment", label: "Goals" },
  { href: "/settings", icon: "settings", label: "Settings" },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const openGoalForm = useUIStore((s) => s.openGoalForm);

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-paper-50 flex justify-around items-center py-3 px-2 z-50 border-t border-ink-300/10 shadow-[0_-4px_16px_rgba(21,15,7,0.05)]">
      {NAV_ITEMS.slice(0, 2).map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 ${
              active ? "text-primary" : "text-on-surface-variant hover:text-primary"
            } transition-colors`}
          >
            <MaterialIcon icon={item.icon} filled={active} />
            <span className="font-mono-label text-[10px]">{item.label}</span>
          </Link>
        );
      })}

      {/* Floating add button */}
      <div className="relative -top-6">
        <button
          className="bg-primary text-paper-50 rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
          onClick={() => openGoalForm()}
        >
          <MaterialIcon icon="add" size="lg" />
        </button>
      </div>

      {NAV_ITEMS.slice(2).map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 ${
              active ? "text-primary" : "text-on-surface-variant hover:text-primary"
            } transition-colors`}
          >
            <MaterialIcon icon={item.icon} filled={active} />
            <span className="font-mono-label text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

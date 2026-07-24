"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { useUIStore } from "@/lib/store/uiStore";

const MAIN_NAV = [
  { href: "/", icon: "dashboard", label: "Dashboard" },
  { href: "/roadmap", icon: "timeline", label: "Visual Roadmap" },
  { href: "/goals", icon: "assignment", label: "Goals Board" },
  { href: "/wall", icon: "auto_awesome", label: "Vision Wall" },
];

const FOOTER_NAV = [
  { href: "/settings", icon: "settings", label: "Settings" },
  { href: "/archive", icon: "inventory_2", label: "Archive" },
  { href: "/about", icon: "face", label: "About" },
];

export function Sidebar() {
  const pathname = usePathname();
  const openGoalForm = useUIStore((s) => s.openGoalForm);

  return (
    <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-paper-100 shadow-sm p-gutter gap-base z-40 border-r border-outline-variant/30">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-headline-sm font-bold text-primary">Chronicle</h1>
        <p className="font-mono-label text-label-mono text-on-surface-variant mt-1">
          Active Streak: 12 Days
        </p>
      </div>

      {/* New Entry CTA */}
      <button
        className="w-full py-3 px-4 bg-primary text-paper-50 rounded-lg font-bold mb-6 hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
        onClick={() => openGoalForm()}
      >
        <MaterialIcon icon="edit" size="sm" />
        New Entry
      </button>

      {/* Main nav */}
      <div className="flex-1 flex flex-col gap-2">
        {MAIN_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                active
                  ? "bg-paper-200 text-primary font-bold -rotate-1 border border-outline-variant"
                  : "text-on-surface-variant hover:bg-paper-aged hover:-rotate-1 active:rotate-0"
              }`}
            >
              <MaterialIcon icon={item.icon} filled={active} size="md" />
              <span className="font-mono-label text-label-mono">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Footer nav */}
      <div className="mt-auto flex flex-col gap-2 pt-4 border-t border-outline-variant/30">
        {FOOTER_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                active
                  ? "bg-paper-200 text-primary font-bold -rotate-1"
                  : "text-on-surface-variant hover:bg-paper-aged hover:-rotate-1 active:rotate-0"
              }`}
            >
              <MaterialIcon icon={item.icon} filled={active} size="md" />
              <span className="text-body-md font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

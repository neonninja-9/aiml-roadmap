"use client";

import { usePathname } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import type { ReactNode } from "react";

const NO_SHELL_ROUTES = ["/chronicle", "/review"];

export function RootAppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // We check if the pathname exactly matches one of the no-shell routes, 
  // or starts with them (though /review and /chronicle don't have sub-routes right now).
  const isNoShell = pathname ? NO_SHELL_ROUTES.some((route) => pathname.startsWith(route)) : false;

  if (isNoShell) {
    return <>{children}</>;
  }

  return <AppShell>{children}</AppShell>;
}

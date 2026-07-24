import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode; // right-side actions
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-section-gap-md gap-6 border-b border-ink-300/30 pb-4">
      <div>
        <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
          {title}
        </h2>
        {subtitle && (
          <p className="font-hand text-handwritten text-on-surface-variant">
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex gap-4">{children}</div>}
    </header>
  );
}

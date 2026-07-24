import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
}

export function Button({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const base = "font-mono-label text-label-mono inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-paper-50 px-6 py-3 rounded-lg hover:opacity-90 active:translate-y-px shadow-sm",
    secondary:
      "border-2 border-primary text-primary px-6 py-3 rounded-lg hover:bg-paper-200 active:translate-y-px",
    ghost:
      "text-on-surface-variant px-3 py-2 rounded-lg hover:bg-paper-aged hover:text-primary",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

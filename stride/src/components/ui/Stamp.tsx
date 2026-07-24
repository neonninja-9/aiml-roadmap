interface StampProps {
  label?: string;
  variant?: "done" | "archived" | "mood";
  mood?: "great" | "good" | "neutral" | "hard";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "w-16 h-16 text-[10px]",
  md: "w-20 h-20 text-sm",
  lg: "w-32 h-32 text-xl",
};

export function Stamp({ label = "DONE", variant = "done", mood, size = "md", className = "" }: StampProps) {
  if (variant === "mood" && mood) {
    return (
      <div
        className={`stamp-mood stamp-mood-${mood} ${SIZE_MAP[size]} ${className}`}
      >
        {mood.charAt(0).toUpperCase() + mood.slice(1)}
      </div>
    );
  }

  if (variant === "archived") {
    return (
      <div
        className={`absolute font-mono-label font-bold uppercase tracking-[4px] border-4 rounded px-4 py-2 pointer-events-none mix-blend-mode-multiply opacity-40 ${className}`}
        style={{
          transform: "rotate(-15deg)",
          borderColor: "var(--color-ink-300)",
          color: "var(--color-ink-300)",
        }}
      >
        {label}
      </div>
    );
  }

  // Default: "done" stamp
  return (
    <div
      className={`stamp-seal ${SIZE_MAP[size]} animate-stamp-in ${className}`}
    >
      {label}
    </div>
  );
}

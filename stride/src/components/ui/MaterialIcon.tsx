interface MaterialIconProps {
  icon: string;
  filled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const SIZE_CLASSES = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
  xl: "text-4xl",
};

export function MaterialIcon({ icon, filled = false, className = "", size = "md" }: MaterialIconProps) {
  return (
    <span
      className={`material-symbols-outlined ${SIZE_CLASSES[size]} ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {icon}
    </span>
  );
}

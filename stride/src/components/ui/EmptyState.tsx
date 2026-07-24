import { MaterialIcon } from "./MaterialIcon";

interface EmptyStateProps {
  message?: string;
  icon?: string;
  className?: string;
}

export function EmptyState({
  message = "Nothing here yet — add your first entry",
  icon = "add_circle",
  className = "",
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-20 ${className}`}>
      <MaterialIcon icon={icon} className="text-ink-300 mb-4" size="xl" />
      <p className="font-hand text-handwritten text-ink-300 max-w-xs">
        {message}
      </p>
    </div>
  );
}

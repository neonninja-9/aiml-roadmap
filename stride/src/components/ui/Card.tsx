import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  rotation?: number;
  categoryColor?: string;
  withWashiTape?: boolean;
  withFoldedCorner?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Card({
  children,
  rotation = 0,
  categoryColor,
  withWashiTape = false,
  withFoldedCorner = false,
  className = "",
  onClick,
}: CardProps) {
  return (
    <div
      className={`relative bg-paper-100 rounded-sm border border-paper-200 card-shadow transition-transform duration-300 hover:rotate-0 ${
        withFoldedCorner ? "folded-corner" : ""
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
      onClick={onClick}
    >
      {/* Category color stripe */}
      {categoryColor && (
        <div
          className={`absolute left-0 top-0 bottom-0 w-2 rounded-l-sm bg-${categoryColor}`}
        />
      )}

      {/* Washi tape decoration */}
      {withWashiTape && (
        <div className="washi-tape -top-3 left-1/2 -translate-x-1/2 w-20 h-6 -rotate-1" />
      )}

      {children}
    </div>
  );
}

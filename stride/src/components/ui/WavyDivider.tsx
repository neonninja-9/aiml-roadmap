interface WavyDividerProps {
  className?: string;
}

export function WavyDivider({ className = "" }: WavyDividerProps) {
  return <div className={`wavy-line w-full opacity-50 ${className}`} />;
}

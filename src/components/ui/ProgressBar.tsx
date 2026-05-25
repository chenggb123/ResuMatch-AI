export interface ProgressBarProps {
  value: number;
  className?: string;
}

export default function ProgressBar({ value, className }: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={`h-1 bg-[#E1F5EE] rounded-full overflow-hidden ${className ?? ''}`.trim()}
    >
      <div
        className="h-full bg-[#7FD1AE] rounded-full transition-all duration-250"
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
}

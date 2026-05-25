'use client';

interface ThresholdSliderProps {
  label: string;
  description: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export default function ThresholdSlider({
  label,
  description,
  value,
  onChange,
  min = 0,
  max = 100,
}: ThresholdSliderProps) {
  return (
    <div className="bg-[#F0FBF6] rounded-xl p-5">
      <div className="text-sm font-medium text-[#1A1A1A] mb-2">{label}</div>
      <div className="text-xs text-[#888] mb-3">{description}</div>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 h-2.5 accent-[#7FD1AE] cursor-pointer"
        />
        <span className="text-lg font-bold text-[#7FD1AE] min-w-[52px] text-center tabular-nums tracking-tight">
          {value}
        </span>
      </div>
    </div>
  );
}

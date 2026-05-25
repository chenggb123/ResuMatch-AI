'use client';

interface DimensionRowProps {
  name: string;
  weight: number;
  color?: string;
  editable?: boolean;
  onWeightChange?: (weight: number) => void;
  onNameChange?: (name: string) => void;
  onRemove?: () => void;
}

export default function DimensionRow({
  name,
  weight,
  color = '#7FD1AE',
  editable = false,
  onWeightChange,
  onNameChange,
  onRemove,
}: DimensionRowProps) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      {/* Name */}
      {editable ? (
        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange?.(e.target.value)}
          placeholder="维度名称"
          className="text-sm text-[#1A1A1A] font-medium min-w-[90px] border border-[#E0E0E0] rounded px-2 py-1 focus:outline-none focus:border-[#7FD1AE]"
        />
      ) : (
        <span className="text-sm text-[#1A1A1A] font-medium min-w-[90px]">
          {name}
        </span>
      )}

      {/* Progress bar */}
      <div className="flex-1 h-2 bg-[#E1F5EE] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${Math.min(weight, 100)}%`, backgroundColor: color }}
        />
      </div>

      {/* Weight label / input */}
      {editable ? (
        <div className="flex items-center gap-0.5 min-w-[52px] justify-end">
          <input
            type="number"
            min={0}
            max={100}
            value={weight}
            onChange={(e) =>
              onWeightChange?.(
                Math.max(0, Math.min(100, Number(e.target.value)))
              )
            }
            className="w-10 text-xs font-semibold text-[#1A1A1A] text-right border border-[#E0E0E0] rounded px-1 py-0.5 focus:outline-none focus:border-[#7FD1AE]"
          />
          <span className="text-xs text-[#888]">%</span>
        </div>
      ) : (
        <span className="text-xs font-semibold text-[#1A1A1A] min-w-[36px] text-right">
          {weight}%
        </span>
      )}

      {/* Remove button */}
      {editable && (
        <button
          type="button"
          onClick={onRemove}
          className="w-6 h-6 flex items-center justify-center border-none bg-transparent text-[#888] rounded hover:bg-red-50 hover:text-red-500 cursor-pointer shrink-0"
          aria-label={`移除 ${name || '维度'}`}
        >
          &#x00D7;
        </button>
      )}
    </div>
  );
}

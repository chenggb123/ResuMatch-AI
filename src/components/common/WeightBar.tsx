'use client';

import type { Dimension } from '@/types';

const COLOR_PALETTE = [
  '#7FD1AE',
  '#60B5E8',
  '#F6B062',
  '#A78BFA',
  '#F472B6',
  '#34D399',
  '#818CF8',
  '#FBBF24',
  '#E8796C',
  '#22D3EE',
] as const;

interface WeightBarProps {
  dimensions: Dimension[];
}

export default function WeightBar({ dimensions }: WeightBarProps) {
  const totalWeight = dimensions.reduce((sum, d) => sum + d.weight, 0);
  const isValid = totalWeight === 100;

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-[#888] shrink-0">权重分布</span>
      <div className="flex-1 h-2 rounded-full bg-[#F0F0F0] overflow-hidden flex">
        {dimensions.map((dim, i) =>
          dim.weight > 0 ? (
            <div
              key={i}
              className="h-full transition-all"
              style={{
                width: `${dim.weight}%`,
                backgroundColor: COLOR_PALETTE[i % COLOR_PALETTE.length],
              }}
            />
          ) : null
        )}
      </div>
      <span
        className={`text-xs font-semibold shrink-0 ${
          isValid ? 'text-[#7FD1AE]' : 'text-[#E24B4A]'
        }`}
      >
        {totalWeight}%
      </span>
    </div>
  );
}

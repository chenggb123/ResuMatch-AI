'use client';

import { useState, useEffect } from 'react';
import type { Dimension } from '@/types';
import DimensionRow from '@/components/jd/DimensionRow';
import { getTemplates } from '@/services/data';
import type { TemplateData } from '@/services/data';

interface CriteriaFormProps {
  dimensions: Dimension[];
  onDimensionsChange: (dimensions: Dimension[]) => void;
}

const COLOR_PALETTE = [
  '#7FD1AE', '#60B5E8', '#F6B062', '#A78BFA', '#F472B6',
  '#34D399', '#818CF8', '#FBBF24', '#E8796C', '#22D3EE',
] as const;

export default function CriteriaForm({
  dimensions,
  onDimensionsChange,
}: CriteriaFormProps) {
  const [showTemplates, setShowTemplates] = useState(false);
  const [templates, setTemplates] = useState<TemplateData[]>([]);

  useEffect(() => {
    getTemplates().then(setTemplates).catch(() => {});
  }, []);

  const totalWeight = dimensions.reduce((sum, d) => sum + d.weight, 0);
  const isValid = totalWeight === 100;

  const addDimension = () => {
    onDimensionsChange([...dimensions, { name: '', weight: 0 }]);
  };

  const updateDimension = (index: number, field: 'name' | 'weight', value: string | number) => {
    const updated = dimensions.map((d, i) => (i === index ? { ...d, [field]: value } : d));
    onDimensionsChange(updated);
  };

  const removeDimension = (index: number) => {
    onDimensionsChange(dimensions.filter((_, i) => i !== index));
  };

  const applyTemplate = (tpl: TemplateData) => {
    onDimensionsChange(tpl.dimensions.map((d) => ({ name: d.name, weight: d.weight })));
    setShowTemplates(false);
  };

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-[#1A1A1A]">评估维度</h3>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowTemplates(!showTemplates)}
            className="text-xs text-[#7FD1AE] bg-transparent border-none cursor-pointer hover:underline"
          >
            从模板导入
          </button>
          {showTemplates && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowTemplates(false)} />
              <div className="absolute right-0 top-full mt-1 bg-white border border-[#F0F0F0] rounded-lg shadow-md z-20 min-w-[160px] overflow-hidden">
                {templates.length === 0 ? (
                  <div className="px-4 py-2 text-xs text-[#888]">暂无模板</div>
                ) : (
                  templates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => applyTemplate(tpl)}
                      className="block w-full text-left px-4 py-2 text-sm text-[#1A1A1A] hover:bg-[#F0FBF6] border-none bg-transparent cursor-pointer"
                    >
                      {tpl.icon} {tpl.name}
                    </button>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Dimension rows */}
      {dimensions.map((dim, i) => (
        <DimensionRow
          key={i}
          name={dim.name}
          weight={dim.weight}
          color={COLOR_PALETTE[i % COLOR_PALETTE.length]}
          editable
          onNameChange={(name) => updateDimension(i, 'name', name)}
          onWeightChange={(weight) => updateDimension(i, 'weight', weight)}
          onRemove={() => removeDimension(i)}
        />
      ))}

      {/* Add dimension button */}
      <button
        type="button"
        onClick={addDimension}
        className="w-full p-3 border border-dashed border-[#7FD1AE] rounded-lg bg-transparent text-[#7FD1AE] text-sm font-medium hover:bg-[#F0FBF6] transition-colors cursor-pointer mt-2"
      >
        + 添加评估维度
      </button>

      {/* Weight summary bar */}
      <div className="mt-4 flex items-center gap-3">
        <span className="text-xs text-[#888] shrink-0">权重分布</span>
        <div className="flex-1 h-2 rounded-full bg-[#F0F0F0] overflow-hidden flex">
          {dimensions.map((dim, i) =>
            dim.weight > 0 ? (
              <div
                key={i}
                className="h-full transition-all"
                style={{ width: `${dim.weight}%`, backgroundColor: COLOR_PALETTE[i % COLOR_PALETTE.length] }}
              />
            ) : null
          )}
        </div>
        <span className={`text-xs font-semibold shrink-0 ${isValid ? 'text-[#7FD1AE]' : 'text-[#E24B4A]'}`}>
          {totalWeight}%
        </span>
      </div>
    </div>
  );
}

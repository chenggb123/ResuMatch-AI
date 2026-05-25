'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface DimensionRow {
  name: string;
  weight: number;
}

interface TemplateEditModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: { name: string; icon: string; dimensions: DimensionRow[] }) => Promise<void>;
  initial?: {
    name: string;
    icon: string;
    dimensions: DimensionRow[];
  };
}

export default function TemplateEditModal({ open, onClose, onSave, initial }: TemplateEditModalProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [icon, setIcon] = useState(initial?.icon ?? '📋');
  const [dimensions, setDimensions] = useState<DimensionRow[]>(
    initial?.dimensions ?? [
      { name: '', weight: 30 },
      { name: '', weight: 25 },
      { name: '', weight: 20 },
      { name: '', weight: 15 },
      { name: '', weight: 10 },
    ],
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setName(initial?.name ?? '');
      setIcon(initial?.icon ?? '📋');
      setDimensions(
        initial?.dimensions ?? [
          { name: '', weight: 30 },
          { name: '', weight: 25 },
          { name: '', weight: 20 },
          { name: '', weight: 15 },
          { name: '', weight: 10 },
        ],
      );
    }
  }, [open, initial]);

  const totalWeight = dimensions.reduce((s, d) => s + d.weight, 0);
  const valid = name.trim().length > 0 && dimensions.every((d) => d.name.trim().length > 0) && totalWeight === 100;

  const addDimension = () => {
    setDimensions((prev) => [...prev, { name: '', weight: 0 }]);
  };

  const removeDimension = (index: number) => {
    setDimensions((prev) => prev.filter((_, i) => i !== index));
  };

  const updateDimension = (index: number, field: keyof DimensionRow, value: string | number) => {
    setDimensions((prev) =>
      prev.map((d, i) => (i === index ? { ...d, [field]: value } : d)),
    );
  };

  const handleSave = async () => {
    if (!valid || saving) return;
    setSaving(true);
    try {
      await onSave({ name: name.trim(), icon, dimensions });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const iconOptions = ['📋', '💻', '👥', '🎨', '🔬', '📊', '⚙️', '🎯', '📝', '🏆'];

  return (
    <Modal open={open} onClose={onClose} title={initial ? '编辑模板' : '新建模板'} wide>
      <div className="flex flex-col gap-5">
        {/* Name + Icon */}
        <div className="flex gap-4">
          <div className="flex-1 flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#1A1A1A]">模板名称</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：技术岗模板" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#1A1A1A]">图标</label>
            <div className="flex gap-1 flex-wrap max-w-[180px]">
              {iconOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setIcon(opt)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg border text-base cursor-pointer transition-all ${
                    icon === opt
                      ? 'border-[#7FD1AE] bg-[#E1F5EE]'
                      : 'border-[#E0E0E0] bg-white hover:border-[#7FD1AE]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dimensions */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-[#1A1A1A]">评估维度</label>
            <span className={`text-xs ${totalWeight === 100 ? 'text-[#0F6E56]' : totalWeight > 100 ? 'text-[#E24B4A]' : 'text-[#888]'}`}>
              权重总计: {totalWeight}% {totalWeight === 100 ? '✓' : totalWeight > 100 ? '(超过100%)' : '(不足100%)'}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {/* Header */}
            <div className="grid grid-cols-[1fr_100px_44px] gap-2 px-1">
              <span className="text-xs text-[#888]">维度名称</span>
              <span className="text-xs text-[#888] text-center">权重 (%)</span>
              <span />
            </div>

            {dimensions.map((dim, i) => (
              <div key={i} className="grid grid-cols-[1fr_100px_44px] gap-2 items-center">
                <Input
                  value={dim.name}
                  onChange={(e) => updateDimension(i, 'name', e.target.value)}
                  placeholder={`维度 ${i + 1}`}
                />
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={dim.weight}
                    onChange={(e) => updateDimension(i, 'weight', Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                    className="bg-[#FAFBF9] border border-[#E0E0E0] rounded-lg focus:border-[#7FD1AE] focus:shadow-[0_0_0_3px_rgba(127,209,174,0.15)] focus:outline-none transition-all h-10 px-3 w-full text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeDimension(i)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#E0E0E0] bg-white text-[#888] hover:text-[#E24B4A] hover:border-[#E24B4A] cursor-pointer transition-all text-sm"
                  disabled={dimensions.length <= 1}
                  aria-label="删除维度"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addDimension}
            className="mt-2 text-xs text-[#0F6E56] hover:text-[#7FD1AE] cursor-pointer bg-transparent border-none px-1 py-1"
          >
            + 添加维度
          </button>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2 border-t border-[#F0F0F0]">
          <Button variant="secondary" onClick={onClose}>取消</Button>
          <Button variant="primary" onClick={handleSave} disabled={!valid || saving}>
            {saving ? '保存中...' : '保存'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

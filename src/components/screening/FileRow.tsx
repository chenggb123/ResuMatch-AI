'use client';

import type { FileStatus } from '@/types';

interface FileRowProps {
  name: string;
  status: FileStatus;
  score?: number;
  onDelete?: () => void;
  onRetry?: () => void;
}

const STATUS_CONFIG: Record<FileStatus, { label: string; className: string }> = {
  pending: { label: '⏳ 等待中', className: 'text-[#999]' },
  parsing: { label: '⟳ 解析中…', className: 'text-[#EF9F27]' },
  parsed: { label: '✓ 解析完成', className: 'text-[#7FD1AE]' },
  analyzing: { label: '⟳ AI 评分中…', className: 'text-[#378ADD]' },
  analyzed: { label: '✓ 评分完成', className: 'text-[#7FD1AE]' },
  error: { label: '✗ 评分异常', className: 'text-[#E24B4A]' },
  failed: { label: '✗ 解析失败', className: 'text-[#E24B4A]' },
};

export default function FileRow({ name, status, score, onDelete, onRetry }: FileRowProps) {
  const { label, className: statusClass } = STATUS_CONFIG[status];

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[#F0F0F0] last:border-b-0">
      <span className="text-lg flex-shrink-0">📄</span>
      <span className="flex-1 text-sm truncate" title={name}>
        {name}
      </span>
      {score !== undefined && (
        <span className={`text-xs font-semibold ${score >= 70 ? 'text-[#0F6E56]' : score >= 40 ? 'text-[#EF9F27]' : 'text-[#E24B4A]'}`}>
          {score}分
        </span>
      )}
      <span className={`text-xs ${statusClass}`}>{label}</span>
      {status === 'failed' && onRetry && (
        <button
          onClick={onRetry}
          className="text-[#0F6E56] text-sm hover:underline transition-colors flex-shrink-0"
        >
          重试
        </button>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          className="text-sm text-[#888] hover:text-[#1A1A1A] transition-colors flex-shrink-0"
        >
          删除
        </button>
      )}
    </div>
  );
}

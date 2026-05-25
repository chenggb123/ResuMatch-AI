'use client';

import type { ScreeningTask } from '@/types';

interface ScreeningTaskCardProps {
  task: ScreeningTask;
  onViewReport?: (task: ScreeningTask) => void;
  onViewResumes?: (task: ScreeningTask) => void;
  onDelete?: (task: ScreeningTask) => void;
}

function statusConfig(status: string) {
  switch (status) {
    case 'completed':
      return { label: '已完成', className: 'bg-[#E1F5EE] text-[#0F6E56]' };
    case 'failed':
      return { label: '失败', className: 'bg-[#FCEBEB] text-[#A32D2D]' };
    default:
      return { label: status, className: 'bg-[#F0F0F0] text-[#888]' };
  }
}

export default function ScreeningTaskCard({ task, onViewReport, onViewResumes, onDelete }: ScreeningTaskCardProps) {
  const status = statusConfig(task.status);

  return (
    <div className="border border-[#F0F0F0] rounded-xl overflow-hidden bg-white hover:shadow-sm transition-shadow">
      {/* Gradient top bar */}
      <div className="h-1 bg-gradient-to-r from-[#7FD1AE] to-[#C3EBDD]" />
      <div className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#F0FBF6] flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F6E56" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[#1A1A1A]">
                筛选任务 #{task.id}
              </span>
              <span className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-medium ${status.className}`}>
                {status.label}
              </span>
            </div>
            <div className="text-xs text-[#888] mt-0.5">
              {task.date} · {task.stats.resumes}份简历
              {task.stats.recommended > 0 && ` · 推荐 ${task.stats.recommended}人`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {task.status === 'completed' && (
            <>
              <button
                onClick={() => onViewResumes?.(task)}
                className="text-xs text-[#0F6E56] bg-transparent border border-[#C3EBDD] px-2.5 py-1.5 rounded-lg hover:bg-[#F0FBF6] cursor-pointer transition-colors"
              >
                📥 简历清单
              </button>
              <button
                onClick={() => onViewReport?.(task)}
                className="text-xs text-white bg-[#7FD1AE] border border-[#7FD1AE] px-2.5 py-1.5 rounded-lg hover:bg-[#5BBF97] cursor-pointer transition-colors"
              >
                📊 查看报告
              </button>
            </>
          )}
          <button
            onClick={() => onDelete?.(task)}
            className="text-sm text-[#E24B4A] bg-transparent border border-transparent opacity-50 hover:opacity-100 hover:bg-[rgba(239,68,68,0.08)] px-1.5 py-1 rounded cursor-pointer transition-all"
            title="删除任务"
          >
            🗑︎
          </button>
        </div>
      </div>
    </div>
  );
}

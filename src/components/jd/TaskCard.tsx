'use client';

import type { ScreeningTask } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

interface TaskCardProps {
  task: ScreeningTask;
  onViewReport?: (task: ScreeningTask) => void;
  onViewResumes?: (task: ScreeningTask) => void;
  onDelete?: (task: ScreeningTask) => void;
}

export default function TaskCard({
  task,
  onViewReport,
  onViewResumes,
  onDelete,
}: TaskCardProps) {
  const isFailed = task.status === 'failed';

  return (
    <div
      className={`bg-white border border-[#F0F0F0] rounded-lg p-4 hover:shadow-sm transition-shadow ${
        isFailed ? 'border-l-[3px] border-l-[#E24B4A]' : ''
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span>&#x1F4CA;</span>
          <span className="text-sm font-medium text-[#1A1A1A]">
            筛选任务 #{task.id.slice(0, 8)}
          </span>
          <span className="text-xs text-[#888]">{task.date}</span>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isFailed ? 'danger' : 'success'}>
            {isFailed ? '失败' : '已完成'}
          </Badge>
          <Button variant="secondary" size="sm" onClick={() => onViewReport?.(task)}>
            查看报告
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onViewResumes?.(task)}>
            简历清单
          </Button>
          <button
            onClick={() => onDelete?.(task)}
            className="text-sm text-[#E24B4A] bg-transparent border border-transparent opacity-50 hover:opacity-100 hover:bg-[rgba(239,68,68,0.08)] px-1.5 py-1 rounded cursor-pointer transition-all"
            title="删除任务"
          >
            🗑︎
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="text-xs text-[#666] flex gap-1.5 flex-wrap">
        <span>简历总数: {task.stats.resumes}</span>
        <span>|</span>
        <span>推荐: {task.stats.recommended}</span>
        <span>|</span>
        <span>待定: {task.stats.pending}</span>
        <span>|</span>
        <span>淘汰: {task.stats.rejected}</span>
        {task.stats.error !== undefined && (
          <>
            <span>|</span>
            <span>异常: {task.stats.error}</span>
          </>
        )}
        <span>|</span>
        <span>耗时: {task.stats.duration}</span>
      </div>
    </div>
  );
}

'use client';

import Button from '@/components/ui/Button';

interface ReportHeaderProps {
  title: string;
  dept: string;
  salary: string;
  location: string;
  time: string;
  duration: string;
  total: number;
  recommended: number;
  reportId: string;
  onExport?: () => void;
  onBack?: () => void;
}

export default function ReportHeader({
  title, dept, salary, location, time, duration, total, recommended, reportId,
  onExport, onBack,
}: ReportHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="text-[24px] font-medium leading-tight">ResuMatch AI 岗位筛选分析报告</h1>
        <div className="text-sm text-[#666] mt-1">
          {title} <span className="text-[#888]">|</span> {dept} <span className="text-[#888]">|</span> {salary} <span className="text-[#888]">|</span> {location}
        </div>
        <div className="text-xs text-[#888] mt-1 flex gap-4 flex-wrap">
          <span>分析时间: {time}</span>
          <span>耗时: {duration}</span>
          <span>分析简历: {total}份</span>
          <span>推荐人数: {recommended}人</span>
          <span>任务ID: {reportId}</span>
        </div>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <Button variant="secondary" size="sm" onClick={onExport}>
          导出报告
        </Button>
        <Button variant="ghost" size="sm" onClick={onBack}>
          返回
        </Button>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import ProgressBar from '@/components/ui/ProgressBar';

interface LogLine {
  time: string;
  message: string;
}

interface EvaluationProgressProps {
  total: number;
  evaluated: number;
  stats: { recommended: number; pending: number; rejected: number; error: number };
  logs: LogLine[];
  isComplete: boolean;
}

export default function EvaluationProgress({
  total,
  evaluated,
  stats,
  logs,
  isComplete,
}: EvaluationProgressProps) {
  const logRef = useRef<HTMLDivElement>(null);
  const percent = total > 0 ? Math.round((evaluated / total) * 100) : 0;

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="rounded-xl overflow-hidden bg-white border border-[#eee]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#085041] to-[#0F6E56] p-4 px-6 flex items-center gap-3">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="flex-shrink-0">
          <circle cx="16" cy="16" r="16" fill="white" fillOpacity="0.2" />
          <path d="M18.5 11C15 12 13 14.5 13 16.5C13 19 15 21.5 18.5 22.5C16 22 14 20 14 16.5C14 13 16 11 18.5 11Z" fill="white" />
        </svg>
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-sm">
            {isComplete ? 'AI 评估完成' : 'AI 正在评估简历'}
          </h4>
          <p className="text-white/75 text-xs truncate">
            {isComplete
              ? `共评估 ${total} 份简历`
              : `评估中 ${evaluated}/${total} 份简历`}
          </p>
        </div>
        {!isComplete && (
          <div className="flex gap-1 flex-shrink-0">
            <span className="w-[7px] h-[7px] rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0s', animationDuration: '1.4s' }} />
            <span className="w-[7px] h-[7px] rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0.2s', animationDuration: '1.4s' }} />
            <span className="w-[7px] h-[7px] rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0.4s', animationDuration: '1.4s' }} />
          </div>
        )}
      </div>

      <div className="p-5 px-6 flex flex-col gap-4">
        {/* Progress bar */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-[#1A1A1A]">评估进度</span>
            <span className="text-xs text-[#888]">{evaluated}/{total} ({percent}%)</span>
          </div>
          <ProgressBar value={percent} className="h-2.5" />
        </div>

        {/* Stats row */}
        <div className="flex gap-3 flex-wrap">
          <StatBadge label="推荐" value={stats.recommended} color="bg-[#E1F5EE] text-[#0F6E56]" />
          <StatBadge label="待定" value={stats.pending} color="bg-[#FFF8E1] text-[#BA7517]" />
          <StatBadge label="淘汰" value={stats.rejected} color="bg-[#FCEBEB] text-[#A32D2D]" />
          {stats.error > 0 && (
            <StatBadge label="异常" value={stats.error} color="bg-[#F0F0F0] text-[#666]" />
          )}
        </div>

        {/* Log console */}
        <div>
          <p className="text-xs font-medium text-[#666] mb-1.5">实时日志</p>
          <div
            ref={logRef}
            className="bg-[#F0FBF6] rounded-lg p-3 px-4 max-h-[160px] overflow-y-auto font-mono text-xs leading-relaxed"
          >
            {logs.length === 0 && (
              <p className="text-[#888]">等待分析开始...</p>
            )}
            {logs.map((log, idx) => (
              <p key={idx} className="text-[#666]">
                <span className="text-[#888] mr-2">{log.time}</span>
                {log.message}
              </p>
            ))}
            {!isComplete && logs.length > 0 && (
              <p className="text-[#7FD1AE] inline-block animate-pulse">_</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBadge({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>
      {label}: {value}
    </span>
  );
}

'use client';

import { useEffect, useRef } from 'react';

interface LogEntry {
  step: number;
  time: string;
  message: string;
}

interface AnalysisLogConsoleProps {
  logs: LogEntry[];
  isRunning: boolean;
  isIdle: boolean;
}

export default function AnalysisLogConsole({ logs, isRunning, isIdle }: AnalysisLogConsoleProps) {
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div
      ref={logRef}
      className="bg-[#F0FBF6] rounded-lg p-3 px-4 max-h-[140px] overflow-y-auto font-mono text-xs leading-relaxed"
    >
      {logs.length === 0 && isIdle && (
        <p className="text-[#888]">等待分析开始...</p>
      )}
      {logs.map((log, idx) => (
        <p key={idx} className="text-[#666]">
          <span className="text-[#888] mr-2">{log.time}</span>
          {log.message}
        </p>
      ))}
      {isRunning && (
        <p className="text-[#7FD1AE] inline-block animate-pulse">_</p>
      )}
    </div>
  );
}

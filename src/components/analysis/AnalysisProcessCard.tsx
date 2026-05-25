'use client';

import { useEffect, useRef } from 'react';
import AnalysisLogConsole from './AnalysisLogConsole';

interface StepData {
  number: number;
  title: string;
  desc: string;
}

interface LogEntry {
  step: number;
  time: string;
  message: string;
}

interface AnalysisProcessCardProps {
  currentStep: number;
  steps: StepData[];
  logs: LogEntry[];
  subtitles: Record<number, string>;
  onComplete?: () => void;
}

function StepDot({ status, number }: { status: 'pending' | 'active' | 'done'; number: number }) {
  if (status === 'done') {
    return (
      <div className="w-7 h-7 rounded-full bg-[#5BBF97] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
        &#10003;
      </div>
    );
  }
  return (
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
        status === 'active'
          ? 'bg-[#0F6E56] text-white shadow-[0_0_0_4px_rgba(127,209,174,0.25)]'
          : 'bg-gray-100 text-[#888]'
      }`}
    >
      {number}
    </div>
  );
}

function StatusBadge({ status }: { status: 'pending' | 'running' | 'done' }) {
  const config: Record<string, { label: string; className: string }> = {
    pending: { label: '等待中', className: 'bg-gray-100 text-[#888]' },
    running: { label: '进行中…', className: 'bg-[#7FD1AE]/15 text-[#0F6E56] font-medium' },
    done: { label: '已完成 ✓', className: 'bg-[#E1F5EE] text-[#0F6E56]' },
  };
  const { label, className } = config[status];
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs flex-shrink-0 ${className}`}>
      {label}
    </span>
  );
}

export default function AnalysisProcessCard({
  currentStep,
  steps,
  logs,
  subtitles,
  onComplete,
}: AnalysisProcessCardProps) {
  const isRunning = currentStep > 0 && currentStep < 4;
  const isIdle = currentStep === 0;
  const completedRef = useRef(false);

  useEffect(() => {
    if (currentStep === 4 && onComplete && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
    if (currentStep < 4) {
      completedRef.current = false;
    }
  }, [currentStep, onComplete]);

  const filteredLogs = logs.filter((log) => log.step <= currentStep);

  return (
    <div
      className={`rounded-xl overflow-hidden bg-white border border-[#eee] ${
        isRunning ? 'animate-[ai-glow_2s_ease-in-out_infinite]' : ''
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#085041] to-[#0F6E56] p-4 px-6 flex items-center gap-3">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="flex-shrink-0">
          <circle cx="16" cy="16" r="16" fill="white" fillOpacity="0.2" />
          <path d="M18.5 11C15 12 13 14.5 13 16.5C13 19 15 21.5 18.5 22.5C16 22 14 20 14 16.5C14 13 16 11 18.5 11Z" fill="white" />
        </svg>
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-sm">AI 正在思考</h4>
          <p className="text-white/75 text-xs truncate">
            {subtitles[currentStep] ?? subtitles[0]}
          </p>
        </div>
        {isRunning && (
          <div className="flex gap-1 flex-shrink-0">
            {[0, 0.2, 0.4].map((delay, i) => (
              <span
                key={i}
                className="w-[7px] h-[7px] rounded-full bg-white/60 animate-[ai-pulse_1.4s_ease-in-out_infinite]"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Step list */}
      <div className="p-5 px-6">
        {steps.map((step) => {
          let dotStatus: 'pending' | 'active' | 'done';
          let badgeStatus: 'pending' | 'running' | 'done';

          if (step.number < currentStep) {
            dotStatus = 'done';
            badgeStatus = 'done';
          } else if (step.number === currentStep) {
            dotStatus = 'active';
            badgeStatus = 'running';
          } else {
            dotStatus = 'pending';
            badgeStatus = 'pending';
          }

          return (
            <div
              key={step.number}
              className="flex items-start gap-3.5 py-3 border-b border-[#eee] last:border-b-0"
            >
              <StepDot status={dotStatus} number={step.number} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1A1A1A]">{step.title}</p>
                {currentStep >= step.number && (
                  <p className="text-xs text-[#888] mt-0.5">{step.desc}</p>
                )}
              </div>
              <StatusBadge status={badgeStatus} />
            </div>
          );
        })}
      </div>

      {/* AI log console */}
      <div className="px-6 pb-5">
        <AnalysisLogConsole logs={filteredLogs} isRunning={isRunning} isIdle={isIdle} />
      </div>
    </div>
  );
}

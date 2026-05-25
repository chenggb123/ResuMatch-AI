'use client';

import { useEffect, useRef } from 'react';

interface LogLine {
  time: string;
  message: string;
}

interface AnalysisStepsProps {
  currentStep: number;
  onComplete?: () => void;
  logs?: LogLine[];
}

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

const STEPS: StepData[] = [
  { number: 1, title: '解析简历文档', desc: '提取文本、结构化字段、技能关键词' },
  { number: 2, title: '深度学习岗位画像', desc: '分析JD需求、提取核心能力权重' },
  { number: 3, title: 'AI 语义匹配评分', desc: '大模型逐项比对简历与岗位的匹配度' },
  { number: 4, title: '生成多维分析报告', desc: '综合评分、人才洞察、招聘建议' },
];

const LOGS: LogEntry[] = [
  { step: 1, time: '--:--:--', message: 'AI 分析引擎就绪，模型版本: ResuMatch-LLM v4.2' },
  { step: 1, time: '--:--:--', message: '正在读取简历文件…' },
  { step: 1, time: '--:--:--', message: 'PDF 文本提取完成，结构化字段识别中' },
  { step: 1, time: '--:--:--', message: '技能关键词抽取 → 工作经历分句 → 教育背景归一化' },
  { step: 2, time: '--:--:--', message: '加载岗位需求描述，语义向量化中…' },
  { step: 2, time: '--:--:--', message: '核心能力权重分配: 技术栈 35% | 项目经验 25% | 教育背景 15% | 软技能 15% | 证书 10%' },
  { step: 2, time: '--:--:--', message: '岗位画像向量 (384-dim) 构建完成' },
  { step: 2, time: '--:--:--', message: '多维岗位画像已就绪，进入匹配阶段' },
  { step: 3, time: '--:--:--', message: '简历#1 深度匹配中… 技术栈一致性: 91%' },
  { step: 3, time: '--:--:--', message: '简历#2 深度匹配中… 技术栈一致性: 76%' },
  { step: 3, time: '--:--:--', message: '简历#3 深度匹配中… 技术栈一致性: 63%' },
  { step: 3, time: '--:--:--', message: '语义相似度计算完成 · 综合排名生成中' },
  { step: 4, time: '--:--:--', message: '多维度评分聚合: 技能/经验/教育/软技能/文化' },
  { step: 4, time: '--:--:--', message: '人才画像聚类完成 · 竞争优势分析中' },
  { step: 4, time: '--:--:--', message: 'AI 评语生成 · 每条候选人评价已写入' },
  { step: 4, time: '--:--:--', message: '—— AI 筛选流程全部完成 ——' },
];

const SUBTITLES: Record<number, string> = {
  0: '准备就绪，等待开始分析',
  1: 'AI 引擎提取文本与结构化信息…',
  2: '分析 JD 需求、提取核心能力权重…',
  3: '逐项比对简历与岗位的匹配度…',
  4: '综合评分、人才洞察、招聘建议…',
};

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

export default function AnalysisSteps({ currentStep, onComplete, logs = [] }: AnalysisStepsProps) {
  const logRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [currentStep]);

  const filteredLogs = logs.length > 0 ? logs : LOGS.filter((log) => log.step <= currentStep);

  return (
    <div
      className={`rounded-xl overflow-hidden bg-white border border-[#eee] ${
        isRunning ? 'animate-[ai-glow_2s_ease-in-out_infinite]' : ''
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#085041] to-[#0F6E56] p-4 px-6 flex items-center gap-3">
        {/* AI icon - circle with crescent moon */}
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="flex-shrink-0">
          <circle cx="16" cy="16" r="16" fill="white" fillOpacity="0.2" />
          <path
            d="M18.5 11C15 12 13 14.5 13 16.5C13 19 15 21.5 18.5 22.5C16 22 14 20 14 16.5C14 13 16 11 18.5 11Z"
            fill="white"
          />
        </svg>

        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-sm">AI 正在思考</h4>
          <p className="text-white/75 text-xs truncate">
            {SUBTITLES[currentStep] ?? SUBTITLES[0]}
          </p>
        </div>

        {/* Pulse dots */}
        {isRunning && (
          <div className="flex gap-1 flex-shrink-0">
            <span
              className="w-[7px] h-[7px] rounded-full bg-white/60 animate-[ai-pulse_1.4s_ease-in-out_infinite]"
              style={{ animationDelay: '0s' }}
            />
            <span
              className="w-[7px] h-[7px] rounded-full bg-white/60 animate-[ai-pulse_1.4s_ease-in-out_infinite]"
              style={{ animationDelay: '0.2s' }}
            />
            <span
              className="w-[7px] h-[7px] rounded-full bg-white/60 animate-[ai-pulse_1.4s_ease-in-out_infinite]"
              style={{ animationDelay: '0.4s' }}
            />
          </div>
        )}
      </div>

      {/* Step list */}
      <div className="p-5 px-6">
        {STEPS.map((step) => {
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
        <div
          ref={logRef}
          className="bg-[#F0FBF6] rounded-lg p-3 px-4 max-h-[140px] overflow-y-auto font-mono text-xs leading-relaxed"
        >
          {filteredLogs.length === 0 && isIdle && (
            <p className="text-[#888]">等待分析开始...</p>
          )}
          {filteredLogs.map((log, idx) => (
            <p key={idx} className="text-[#666]">
              <span className="text-[#888] mr-2">{log.time}</span>
              {log.message}
            </p>
          ))}
          {isRunning && (
            <p className="text-[#7FD1AE] inline-block animate-pulse">_</p>
          )}
        </div>
      </div>
    </div>
  );
}

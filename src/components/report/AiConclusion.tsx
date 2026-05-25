'use client';

import EvaluationSection from '@/components/common/EvaluationSection';

interface AnalysisData {
  overall: string;
  insights: string[];
  advice: string[];
  jdAdjust: string;
}

interface AiConclusionProps {
  analysis: AnalysisData;
}

export default function AiConclusion({ analysis }: AiConclusionProps) {
  const hasOverall = !!analysis.overall;
  const hasInsights = analysis.insights && analysis.insights.length > 0;
  const hasAdvice = analysis.advice && analysis.advice.length > 0;
  const hasJdAdjust = !!analysis.jdAdjust;

  if (!hasOverall && !hasInsights && !hasAdvice && !hasJdAdjust) return null;

  return (
    <div className="mb-6 border-l-4 border-l-[#7FD1AE] p-5 bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <h3 className="text-lg font-medium mb-4">综合分析结论</h3>
      <div className="flex flex-col gap-4">
        {hasOverall && (
          <EvaluationSection title="整体评估">
            <p className="text-sm leading-relaxed">{analysis.overall}</p>
          </EvaluationSection>
        )}
        {hasInsights && (
          <EvaluationSection title="人才洞察">
            <ul className="m-0 pl-[18px] text-sm leading-relaxed">
              {analysis.insights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </EvaluationSection>
        )}
        {hasAdvice && (
          <EvaluationSection title="招聘建议">
            <ul className="m-0 pl-[18px] text-sm leading-relaxed list-none">
              {analysis.advice.map((item, i) => (
                <li key={i}>
                  <span className="text-[#0F6E56] font-medium">{i + 1}.{i < 2 ? ' ★' : ''}</span> {item}
                </li>
              ))}
            </ul>
          </EvaluationSection>
        )}
        {hasJdAdjust && (
          <EvaluationSection title="JD调整建议">
            <p className="text-sm leading-relaxed">{analysis.jdAdjust}</p>
          </EvaluationSection>
        )}
      </div>
    </div>
  );
}

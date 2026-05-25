'use client';

import { useState, useEffect, useCallback } from 'react';
import Modal from '@/components/ui/Modal';
import ReportHeader from './ReportHeader';
import StatsOverview from './StatsOverview';
import CandidateRanking from './CandidateRanking';
import AiConclusion from './AiConclusion';
import RadarChart, { type RadarCandidate } from './RadarChart';
import ScoreDistribution from './ScoreDistribution';
import DimensionTable from './DimensionTable';
import { getReportByJobId, getReportByTaskId } from '@/services/data';
import type { Candidate, AnalysisReport } from '@/types';

const DIMENSION_LABELS = ['技能', '经验', '项目', '学历', '软技能'];

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
  jdId: string | null;
  taskId?: string | null;
}

function getBestScores(candidates: Candidate[]): number[] {
  const best: number[] = [];
  const valid = candidates.filter((c) => c.scores && c.scores.length > 0 && c.grade !== 'error');
  if (valid.length === 0) return [];
  const dimCount = Math.max(...valid.map((c) => c.scores!.length));
  for (let i = 0; i < dimCount; i++) {
    let maxVal = -1;
    for (const c of valid) {
      if (c.scores![i] > maxVal) maxVal = c.scores![i];
    }
    best.push(maxVal);
  }
  return best;
}

export default function ReportModal({ open, onClose, jdId, taskId }: ReportModalProps) {
  const [report, setReport] = useState<AnalysisReport | null>(null);

  useEffect(() => {
    if (open && jdId) {
      // Prefer task-specific report, fall back to most-recent-task report
      const fetchReport = taskId
        ? getReportByTaskId(taskId)
        : getReportByJobId(jdId);
      fetchReport.then((r) => setReport(r ?? null));
    } else if (!open) {
      setReport(null);
    }
  }, [jdId, taskId, open]);

  const handleExport = useCallback(() => {
    if (!report) return;
    const { title, dept, salary, location, time, duration, stats, analysis, candidates } = report;
    const [total, recommended, pending, rejected, errors] = stats;

    const gradeLabel: Record<string, string> = {
      recommended: '推荐面试',
      pending: '待定',
      rejected: '淘汰',
      error: '异常',
    };

    const DIM_LABELS = ['技能', '经验', '项目', '学历', '软技能'];

    const candidateCards = candidates
      .map((c, i) => {
        const dims =
          c.scores && c.scores.length > 0 && c.grade !== 'error'
            ? `<div style="display:flex;gap:6px;margin:8px 0">${c.scores.slice(0, 5).map((s, di) => `<div style="flex:1;background:#e8f5ee;border-radius:6px;padding:6px;text-align:center;font-size:12px"><div style="color:#888;font-size:10px">${DIM_LABELS[di] || ''}</div><div style="font-size:15px;font-weight:600;color:#0F6E56">${s}</div></div>`).join('')}</div>`
            : '';

        const keywordsHtml =
          c.keywords && c.keywords.length > 0 && c.grade !== 'error'
            ? `<div style="margin:6px 0;font-size:12px;color:#555">匹配关键词：${c.keywords.map((k) => `<span style="display:inline-block;padding:1px 8px;margin:2px;border-radius:10px;font-size:11px;${k.m ? 'background:#E1F5EE;color:#2E8B66' : 'background:#FCEBEB;color:#C53030'}">${k.n} ${k.m ? '✓' : '✗'}</span>`).join('')}</div>`
            : '';

        const contactHtml =
          c.grade === 'recommended'
            ? `<div style="font-size:12px;color:#666;margin:4px 0">${c.phone ? `电话: ${c.phone.slice(0, 3)}****${c.phone.slice(-4)}` : ''} ${c.email ? `邮箱: ${c.email}` : ''}</div>`
            : '';

        const adviceHtml =
          c.advice && c.grade !== 'error'
            ? `<div style="background:#f0fbf6;border-left:3px solid #7FD1AE;border-radius:6px;padding:8px 10px;margin:6px 0;font-size:12px"><strong>面试建议：</strong>${c.advice}</div>`
            : '';

        const commentHtml =
          c.comment && c.grade !== 'error'
            ? `<div style="background:#f5f5f5;border-radius:6px;padding:8px 10px;margin:6px 0;font-size:12px"><strong>AI评语：</strong>${c.comment}</div>`
            : '';

        const errorHtml =
          c.grade === 'error'
            ? `<div style="color:#999;font-size:12px;padding:8px 0">分析失败，请重试。</div>`
            : '';

        const borderColor = c.grade === 'recommended' ? '#7FD1AE' : c.grade === 'pending' ? '#EF9F27' : '#ccc';
        const rankBg = c.grade === 'recommended' || c.score >= 80 ? '#7FD1AE' : c.grade === 'pending' || c.score >= 60 ? '#EF9F27' : '#ccc';
        const scoreColor = c.grade === 'recommended' || c.score >= 80 ? '#0F6E56' : c.grade === 'pending' || c.score >= 60 ? '#BA7517' : '#A32D2D';

        return `<div style="border:1px solid #eee;border-radius:10px;margin-bottom:10px;overflow:hidden;border-left:3px solid ${borderColor}"><div style="padding:12px 14px 10px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:#fff;background:${rankBg}">${i + 1}</span>
            <span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:11px;font-weight:500;background:${c.grade === 'recommended' ? '#E1F5EE;color:#2E8B66' : c.grade === 'pending' ? '#FFF8E1;color:#B8860B' : c.grade === 'rejected' ? '#FCEBEB;color:#C53030' : '#F0F0F0;color:#666'}">${gradeLabel[c.grade] ?? c.grade}</span>
            <span style="font-size:14px;font-weight:500">${c.name}</span>
            <span style="margin-left:auto;font-size:20px;font-weight:600;color:${scoreColor}">${c.score > 0 ? c.score : ''}</span>
          </div>
          ${contactHtml}${keywordsHtml}${dims}${commentHtml}${adviceHtml}${errorHtml}
        </div></div>`;
      })
      .join('');

    const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8"><title>筛选分析报告 - ${title}</title>
<style>
  body { font-family: 'PingFang SC','Microsoft YaHei',sans-serif; color:#333; padding:40px; }
  h1 { font-size:22px; margin-bottom:4px; }
  .meta { color:#666; font-size:13px; margin-bottom:24px; }
  .stats-bar { display:flex; gap:16px; margin-bottom:24px; }
  .stat-item { background:#f5f5f5; padding:12px 20px; border-radius:8px; text-align:center; }
  .stat-item .num { font-size:24px; font-weight:bold; }
  h2 { font-size:18px; margin:24px 0 12px; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th { background:#f0f7f4; padding:8px 12px; border:1px solid #ddd; text-align:center; font-weight:600; }
  .section { margin-bottom:20px; }
  .section p { line-height:1.7; font-size:13px; }
  ul { padding-left:18px; font-size:13px; line-height:1.7; }
</style></head>
<body>
  <h1>ResuMatch AI 岗位筛选分析报告</h1>
  <div class="meta">
    ${title} | ${dept} | ${salary} | ${location}<br>
    分析时间: ${time} &nbsp; 耗时: ${duration} &nbsp; 简历: ${total}份 &nbsp; 推荐: ${recommended}人
  </div>

  <div class="stats-bar">
    <div class="stat-item"><div class="num">${total}</div><div>总简历</div></div>
    <div class="stat-item"><div class="num" style="color:#0F6E56">${recommended}</div><div>推荐</div></div>
    <div class="stat-item"><div class="num" style="color:#BA7517">${pending}</div><div>待定</div></div>
    <div class="stat-item"><div class="num" style="color:#A32D2D">${rejected}</div><div>淘汰</div></div>
    ${errors > 0 ? `<div class="stat-item"><div class="num" style="color:#666">${errors}</div><div>异常</div></div>` : ''}
  </div>

  <h2>综合分析结论</h2>
  <div class="section">
    <p><strong>整体评估：</strong>${analysis.overall}</p>
  </div>
  ${analysis.insights.length ? `<div class="section"><p><strong>人才洞察：</strong></p><ul>${analysis.insights.map(i => `<li>${i}</li>`).join('')}</ul></div>` : ''}
  ${analysis.advice.length ? `<div class="section"><p><strong>招聘建议：</strong></p><ul>${analysis.advice.map(a => `<li>${a}</li>`).join('')}</ul></div>` : ''}
  ${analysis.jdAdjust ? `<div class="section"><p><strong>JD调整建议：</strong></p><p>${analysis.jdAdjust}</p></div>` : ''}

  <h2>候选人排名</h2>
  ${candidateCards}
  <p style="color:#999;font-size:11px;margin-top:24px">由 ResuMatch AI 自动生成</p>
</body></html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `筛选分析报告_${title}_${time.slice(0, 10)}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [report]);

  if (!report) return null;

  const { title, dept, salary, location, time, duration, stats, analysis, candidates } = report;
  const [total, recommended] = stats;
  const validCandidates = candidates.filter((c) => c.grade !== 'error' && c.score > 0);
  const radarCandidates: RadarCandidate[] = validCandidates
    .filter((c) => c.grade === 'recommended' && c.scores && c.scores.length > 0)
    .slice(0, 3)
    .map((c, i) => ({
      name: c.name,
      color: ['#7FD1AE', '#378ADD', '#EF9F27'][i] || '#888',
      scores: c.scores!.slice(0, 5),
    }));
  const allScores = candidates.filter((c) => c.score > 0).map((c) => c.score);

  return (
    <Modal open={open} onClose={onClose} title="" reportStyle>
      <ReportHeader
        title={title}
        dept={dept}
        salary={salary}
        location={location}
        time={time}
        duration={duration}
        total={stats[0]}
        recommended={stats[1]}
        reportId={`task_${jdId}`}
        onExport={handleExport}
        onBack={onClose}
      />
      <StatsOverview stats={stats} />
      <CandidateRanking candidates={candidates} />
      <AiConclusion analysis={analysis} />
      {radarCandidates.length > 0 && (
        <div className="mb-6 bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
          <h3 className="text-lg font-medium mb-4">候选人评分对比</h3>
          <RadarChart candidates={radarCandidates} dimensions={DIMENSION_LABELS} width={500} height={320} />
        </div>
      )}
      <ScoreDistribution scores={allScores} />
      <DimensionTable candidates={candidates} />
    </Modal>
  );
}

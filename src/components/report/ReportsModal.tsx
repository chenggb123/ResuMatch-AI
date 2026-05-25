'use client';

import { useEffect, useMemo } from 'react';
import { getReportByJobId } from '@/data/reports';
import type { Candidate, CandidateGrade } from '@/types';
import CandidateCard from '@/components/report/CandidateCard';
import RadarChart, { type RadarCandidate } from '@/components/report/RadarChart';
import BarChart from '@/components/report/BarChart';

/* ─── Helpers ─────────────────────────────────────────── */

const DIMENSION_LABELS = ['技能', '经验', '项目', '学历', '软技能'];

function scoreColor(s: number): string {
  if (s >= 85) return 'bg-[#E1F5EE] text-[#0F6E56]';
  if (s >= 60) return 'bg-[#FFF8E1] text-[#BA7517]';
  return 'bg-[#FCEBEB] text-[#A32D2D]';
}

function gradeBadge(grade: CandidateGrade, score: number) {
  switch (grade) {
    case 'recommended':
      return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#E1F5EE] text-[#2E8B66]">&#9733;推荐</span>;
    case 'pending':
      return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#FFF8E1] text-[#B8860B]">&#9678;待定</span>;
    case 'rejected':
      return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#FCEBEB] text-[#C53030]">&#10007;不推荐</span>;
    case 'error':
      return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#F0F0F0] text-[#666]">&#9888;异常</span>;
    default:
      return score >= 80
        ? <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#E1F5EE] text-[#2E8B66]">&#9733;推荐</span>
        : score >= 60
        ? <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#FFF8E1] text-[#B8860B]">&#9678;待定</span>
        : <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#FCEBEB] text-[#C53030]">&#10007;不推荐</span>;
  }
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

/* ─── Component ─────────────────────────────────────────── */

interface ReportsModalProps {
  jdId: string;
  onClose: () => void;
}

export default function ReportsModal({ jdId, onClose }: ReportsModalProps) {
  const report = useMemo(() => getReportByJobId(jdId), [jdId]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!report) {
    return (
      <div
        className="modal-overlay"
        style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)',
          zIndex: 900, display: 'grid', placeItems: 'center',
        }}
        onClick={onClose}
      >
        <div
          className="modal modal-report"
          style={{
            background: '#fff', borderRadius: 'var(--radius-xl)',
            width: 'min(95vw, 400px)', padding: '40px', textAlign: 'center',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <p style={{ color: 'var(--text-secondary)' }}>报告数据未找到 (JD: {jdId})</p>
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 rounded-lg border border-[#F0F0F0] text-sm cursor-pointer"
          >
            关闭
          </button>
        </div>
      </div>
    );
  }

  const {
    title,
    dept,
    salary,
    location,
    time,
    duration,
    stats,
    analysis,
    candidates,
  } = report;

  const [total, recommended, pending, rejected, error] = stats;
  const validCandidates = candidates.filter((c) => c.grade !== 'error' && c.score > 0);
  const radarCandidates: RadarCandidate[] = validCandidates
    .filter((c) => c.grade === 'recommended' && c.scores && c.scores.length > 0)
    .slice(0, 3)
    .map((c, i) => ({
      name: c.name,
      color: ['#7FD1AE', '#378ADD', '#EF9F27'][i] || '#888',
      scores: c.scores!.slice(0, 5),
    }));

  const allScores = candidates
    .filter((c) => c.score > 0)
    .map((c) => c.score);

  const bestScores = useMemo(() => getBestScores(candidates), [candidates]);

  const statCards = [
    { label: '总简历', value: total, bg: 'bg-[#E1F5EE]' },
    { label: '推荐', value: recommended, bg: 'bg-[#E1F5EE]' },
    { label: '待定', value: pending, bg: 'bg-[#FFF8E1]' },
    { label: '不推荐', value: rejected, bg: 'bg-[#FCEBEB]' },
    { label: '异常', value: error, bg: 'bg-[#F0F0F0]' },
  ];

  return (
    <div
      className="modal-overlay"
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)',
        zIndex: 900, display: 'grid', placeItems: 'center',
        animation: 'fade-in 150ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onClick={onClose}
    >
      <div
        className="modal modal-report"
        style={{
          width: 'min(95vw, 1200px)',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: 0,
          background: '#fff',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          animation: 'modal-in 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ─── Sticky Header ─────────────────────────────────── */}
        <div
          className="report-header-sticky"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 2,
            background: '#fff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            padding: '20px 24px',
            borderBottom: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
          }}
        >
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 500, margin: 0, color: 'var(--mint-800)', marginBottom: 6 }}>
              ResuMatch AI 岗位筛选分析报告
            </h2>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 10 }}>
              {title} <span style={{ color: 'var(--text-tertiary)' }}>|</span> {dept}{' '}
              <span style={{ color: 'var(--text-tertiary)' }}>|</span> {salary}{' '}
              <span style={{ color: 'var(--text-tertiary)' }}>|</span> {location}
            </div>
            <div
              style={{
                fontSize: 12,
                color: 'var(--text-tertiary)',
                display: 'flex',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              <span>分析时间: {time}</span>
              <span>耗时: {duration}</span>
              <span>分析简历: {total}份</span>
              <span>推荐人数: {recommended}人</span>
              <span>任务ID: task_{jdId}</span>
            </div>
          </div>
          <div className="flex items-start gap-2 flex-shrink-0">
            <button
              className="btn-secondary btn-sm no-print"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-input)',
                background: '#fff',
                fontSize: 12,
                cursor: 'pointer',
                color: 'var(--text-primary)',
              }}
              onClick={() => {}}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 11V2M5 5l3 3 3-3" />
                <path d="M2 12v1.5A1.5 1.5 0 003.5 15h9a1.5 1.5 0 001.5-1.5V12" />
              </svg>
              导出报告
            </button>
            <button
              className="report-close-btn"
              style={{
                width: 36,
                height: 36,
                border: 'none',
                background: 'transparent',
                borderRadius: '50%',
                fontSize: 18,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-tertiary)',
                transition: 'all 0.15s',
                flexShrink: 0,
              }}
              onClick={onClose}
            >
              &#10005;
            </button>
          </div>
        </div>

        {/* ─── Report Body ───────────────────────────────────── */}
        <div className="report-body" style={{ padding: 24 }}>
          {/* ① Stats Cards */}
          <div className="grid grid-cols-5 gap-3 mb-6">
            {statCards.map((s) => (
              <div
                key={s.label}
                className={`${s.bg} rounded-xl p-4`}
              >
                <div className="text-xs text-[#888]">{s.label}</div>
                <div className="text-2xl font-medium text-[#085041]">{s.value}</div>
              </div>
            ))}
          </div>

          {/* ② Candidate Ranking */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0 }}>候选人排名</h3>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: 0, marginTop: 2 }}>
                  按综合匹配分降序排列
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {candidates.map((c, i) => (
                <CandidateCard key={`${c.name}-${i}`} candidate={c} rank={i + 1} />
              ))}
            </div>
          </div>

          {/* ③ Analysis Conclusion */}
          <div
            className="mb-6"
            style={{
              borderLeft: '4px solid var(--mint-400)',
              padding: 20,
              background: '#fff',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0, marginBottom: 16 }}>
              综合分析结论
            </h3>
            <div className="flex flex-col gap-4">
              <AnalysisSection title="整体评估">
                <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0 }}>{analysis.overall}</p>
              </AnalysisSection>

              <AnalysisSection title="人才洞察">
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.8 }}>
                  {analysis.insights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </AnalysisSection>

              <AnalysisSection title="招聘建议">
                <ul style={{ margin: 0, paddingLeft: 18, listStyle: 'none', fontSize: 13, lineHeight: 1.8 }}>
                  {analysis.advice.map((item, i) => (
                    <li key={i}>
                      <span style={{ color: 'var(--mint-600)', fontWeight: 500 }}>
                        {i + 1}.{i < 2 ? ' ★' : ''}
                      </span>{' '}
                      {item}
                    </li>
                  ))}
                </ul>
              </AnalysisSection>

              <AnalysisSection title="JD调整建议">
                <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0 }}>{analysis.jdAdjust}</p>
              </AnalysisSection>
            </div>
          </div>

          {/* ④ Charts */}
          {radarCandidates.length > 0 && (
            <div
              className="mb-6"
              style={{
                background: '#fff',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                padding: 20,
              }}
            >
              <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0, marginBottom: 16 }}>
                候选人评分对比
              </h3>
              <RadarChart
                candidates={radarCandidates}
                dimensions={DIMENSION_LABELS}
                width={500}
                height={320}
              />
            </div>
          )}

          {allScores.length > 0 && (
            <div
              className="mb-6"
              style={{
                background: '#fff',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                padding: 20,
              }}
            >
              <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0, marginBottom: 16 }}>
                评分分布
              </h3>
              <BarChart scores={allScores} width={500} height={220} />
            </div>
          )}

          {/* ⑤ Detail Table */}
          <div
            className="mb-6"
            style={{
              background: '#fff',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-sm)',
              padding: 20,
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 500, margin: 0, marginBottom: 16 }}>
              各维度评分明细
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ width: 60, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>排名</th>
                    <th style={{ background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px', textAlign: 'left' }}>姓名</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>技能</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>经验</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>项目</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>学历</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>软技能</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>综合</th>
                    <th style={{ width: 80, textAlign: 'center', background: '#F0FBF6', color: '#0F6E56', fontSize: 12, fontWeight: 500, height: 40, padding: '0 12px' }}>等级</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.map((c, i) => (
                    <tr key={`${c.name}-${i}`}>
                      <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">{i + 1}</td>
                      <td className="h-13 px-3 border-b border-[#F0F0F0]">{c.name}</td>
                      {c.grade === 'error' || !c.scores || c.scores.length === 0 ? (
                        <>
                          <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">&mdash;</td>
                          <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">&mdash;</td>
                          <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">&mdash;</td>
                          <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">&mdash;</td>
                          <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">&mdash;</td>
                        </>
                      ) : (
                        c.scores!.slice(0, 5).map((s, di) => (
                          <td key={di} className="text-center h-13 px-3 border-b border-[#F0F0F0]">
                            <span
                              className={`inline-block px-1.5 py-0.5 rounded font-medium ${scoreColor(s)} ${
                                s === bestScores[di] ? 'ring-1 ring-[#7FD1AE]' : ''
                              }`}
                            >
                              {s}
                            </span>
                          </td>
                        ))
                      )}
                      <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">
                        <span className={`inline-block px-1.5 py-0.5 rounded font-medium ${scoreColor(c.score)}`}>
                          {c.score > 0 ? c.score : '—'}
                        </span>
                      </td>
                      <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">
                        {gradeBadge(c.grade, c.score)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Analysis Section Sub-component ──────────────────── */

function AnalysisSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#F9FAFB', borderRadius: 8, padding: '12px 16px' }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: '#0F6E56', marginBottom: 6 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

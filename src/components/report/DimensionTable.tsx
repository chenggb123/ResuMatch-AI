'use client';

import type { Candidate } from '@/types';

const DIMENSION_LABELS = ['技能', '经验', '项目', '学历', '软技能'];

function scoreColor(s: number): string {
  if (s >= 85) return 'bg-[#E1F5EE] text-[#0F6E56]';
  if (s >= 60) return 'bg-[#FFF8E1] text-[#BA7517]';
  return 'bg-[#FCEBEB] text-[#A32D2D]';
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

function gradeBadge(grade: string, score: number) {
  const cls = 'inline-block rounded px-1.5 py-0.5 text-[11px] font-medium';
  switch (grade) {
    case 'recommended':
      return <span className={`${cls} bg-[#E1F5EE] text-[#2E8B66]`}>&#9733;推荐</span>;
    case 'pending':
      return <span className={`${cls} bg-[#FFF8E1] text-[#B8860B]`}>&#9678;待定</span>;
    case 'rejected':
      return <span className={`${cls} bg-[#FCEBEB] text-[#C53030]`}>&#10007;不推荐</span>;
    case 'error':
      return <span className={`${cls} bg-[#F0F0F0] text-[#666]`}>&#9888;异常</span>;
    default:
      return score >= 80
        ? <span className={`${cls} bg-[#E1F5EE] text-[#2E8B66]`}>&#9733;推荐</span>
        : score >= 60
        ? <span className={`${cls} bg-[#FFF8E1] text-[#B8860B]`}>&#9678;待定</span>
        : <span className={`${cls} bg-[#FCEBEB] text-[#C53030]`}>&#10007;不推荐</span>;
  }
}

interface DimensionTableProps {
  candidates: Candidate[];
}

export default function DimensionTable({ candidates }: DimensionTableProps) {
  const bestScores = getBestScores(candidates);

  return (
    <div className="mb-6 bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-5">
      <h3 className="text-lg font-medium mb-4">各维度评分明细</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['排名', '姓名', ...DIMENSION_LABELS, '综合', '等级'].map((h) => (
                <th key={h} className="bg-[#F0FBF6] text-[#0F6E56] text-xs font-medium h-10 px-3 text-center first:text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {candidates.map((c, i) => (
              <tr key={`${c.name}-${i}`} className="even:bg-[#FAFBF9]">
                <td className="text-center h-13 px-3 border-b border-[#F0F0F0]">{i + 1}</td>
                <td className="h-13 px-3 border-b border-[#F0F0F0]">{c.name}</td>
                {c.grade === 'error' || !c.scores || c.scores.length === 0 ? (
                  Array(5).fill(null).map((_, di) => (
                    <td key={di} className="text-center h-13 px-3 border-b border-[#F0F0F0]">&mdash;</td>
                  ))
                ) : (
                  c.scores.slice(0, 5).map((s, di) => (
                    <td key={di} className="text-center h-13 px-3 border-b border-[#F0F0F0]">
                      <span className={`inline-block px-1.5 py-0.5 rounded font-medium ${scoreColor(s)} ${s === bestScores[di] ? 'ring-1 ring-[#7FD1AE]' : ''}`}>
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
  );
}

'use client';

import type { Candidate } from '@/types';

interface CandidateCardProps {
  candidate: Candidate;
  rank: number;
}

const DIMENSION_LABELS = ['技能', '经验', '项目', '学历', '软技能'];

function maskPhone(phone?: string): string {
  if (!phone || phone.length < 7) return phone || '—';
  return phone.slice(0, 3) + '****' + phone.slice(-4);
}

export default function CandidateCard({ candidate, rank }: CandidateCardProps) {
  const { grade, score, name, brief, phone, email, comment, advice, keywords, scores } = candidate;

  // Card border style
  const borderClass = (() => {
    switch (grade) {
      case 'recommended':
        return 'border-l-3 border-l-[#7FD1AE]';
      case 'pending':
        return 'border-l-3 border-l-[#EF9F27]';
      case 'rejected':
        return 'border-l-3 border-l-[#E24B4A] border-l-dashed';
      case 'error':
        return 'border-l-3 border-l-[#ccc] border-l-dashed bg-gray-50 border-dashed';
      default:
        return 'border-l-3 border-l-[#ccc]';
    }
  })();

  // Rank circle style
  const rankCircleClass = (() => {
    if (grade === 'recommended' || score >= 80) return 'bg-[#7FD1AE] text-white';
    if (grade === 'pending' || (score >= 60 && score < 80)) return 'bg-[#EF9F27] text-white';
    return 'bg-[#ccc] text-white';
  })();

  // Score color
  const scoreColorClass = (() => {
    if (grade === 'recommended' || score >= 80) return 'text-[#0F6E56]';
    if (grade === 'pending' || (score >= 60 && score < 80)) return 'text-[#BA7517]';
    return 'text-[#A32D2D]';
  })();

  // Badge
  const badge = (() => {
    switch (grade) {
      case 'recommended':
        return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#E1F5EE] text-[#2E8B66]">&#9733; 推荐</span>;
      case 'pending':
        return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#FFF8E1] text-[#B8860B]">&#9678; 待定</span>;
      case 'rejected':
        return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#FCEBEB] text-[#C53030]">&#10007; 不推荐</span>;
      case 'error':
        return <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#F0F0F0] text-[#666]">&#9888; 异常</span>;
      default:
        return null;
    }
  })();

  const hasScores = scores && scores.length > 0 && grade !== 'error';
  const hasKeywords = keywords && keywords.length > 0 && grade !== 'error';

  return (
    <div className={`bg-white rounded-xl border border-[#F0F0F0] overflow-hidden ${borderClass}`}>
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-2 px-4 pt-3.5">
        <span
          className={`w-7 h-7 rounded-full grid place-items-center text-xs font-medium ${rankCircleClass}`}
        >
          {rank}
        </span>
        {badge}
        <span className="text-sm font-medium">{name}</span>
        <span className="text-[11px] text-[#888] ml-auto">{brief}</span>
        <span className={`text-[22px] font-medium ${scoreColorClass}`}>
          {score > 0 ? score : ''}
        </span>
      </div>

      {/* Detail section */}
      <div className="px-4 pb-3.5">
        {grade === 'recommended' && (
          <>
            {/* Contact */}
            <div className="flex items-center gap-3 text-xs text-[#555] mb-2.5">
              {phone && <span className="cursor-pointer">&#128222; {maskPhone(phone)}</span>}
              {email && (
                <span className="cursor-pointer">
                  &#9993; {email.length > 16 ? email.slice(0, 16) + '…' : email}
                </span>
              )}
            </div>

            {/* Keywords */}
            {hasKeywords && (
              <div className="flex flex-wrap items-center gap-1 mb-2.5">
                <span className="text-[11px] text-[#888] mr-0.5">&#128273; 匹配:</span>
                {keywords!.map((k, i) => (
                  <span
                    key={i}
                    className={`inline-block px-1.5 py-0.5 rounded text-[11px] font-medium ${
                      k.m
                        ? 'bg-[#E1F5EE] text-[#2E8B66]'
                        : 'bg-[#FCEBEB] text-[#C53030]'
                    }`}
                  >
                    {k.n} {k.m ? '✓' : '✗'}
                  </span>
                ))}
              </div>
            )}

            {/* Rating grid */}
            {hasScores && (
              <div className="grid grid-cols-5 gap-1.5 mb-2.5">
                {scores!.slice(0, 5).map((s, i) => (
                  <div key={i} className="bg-[#E1F5EE] rounded p-1 text-center">
                    <div className="text-[9px] text-[#888]">{DIMENSION_LABELS[i] || ''}</div>
                    <div className="text-sm font-medium text-[#0F6E56]">{s}</div>
                  </div>
                ))}
              </div>
            )}

            {/* AI Comment */}
            <div className="bg-gray-50 rounded-lg p-2 px-2.5 text-xs leading-relaxed mb-2.5">
              <strong>AI评语：</strong>
              {comment}
            </div>

            {/* Advice */}
            {advice && (
              <div className="bg-[#F0FBF6] border-l-2 border-l-[#7FD1AE] rounded-lg p-2 px-2.5 text-xs">
                <strong>面试建议：</strong>
                {advice}
              </div>
            )}
          </>
        )}

        {grade === 'pending' && (
          <>
            {/* Keywords */}
            {hasKeywords && (
              <div className="flex flex-wrap items-center gap-1 mb-2.5">
                <span className="text-[11px] text-[#888] mr-0.5">&#128273; 匹配:</span>
                {keywords!.map((k, i) => (
                  <span
                    key={i}
                    className={`inline-block px-1.5 py-0.5 rounded text-[11px] font-medium ${
                      k.m
                        ? 'bg-[#E1F5EE] text-[#2E8B66]'
                        : 'bg-[#FCEBEB] text-[#C53030]'
                    }`}
                  >
                    {k.n} {k.m ? '✓' : '✗'}
                  </span>
                ))}
              </div>
            )}

            {/* AI Comment */}
            <div className="bg-gray-50 rounded-lg p-2 px-2.5 text-xs leading-relaxed">
              <strong>AI评语：</strong>
              {comment}
            </div>
          </>
        )}

        {grade === 'rejected' && (
          <div className="bg-gray-50 rounded-lg p-2 px-2.5 text-xs leading-relaxed">
            <strong>AI评语：</strong>
            {comment}
          </div>
        )}

        {grade === 'error' && (
          <div className="flex justify-between items-center text-xs text-[#888]">
            <span>&#20998;&#26512;&#22833;&#36133;&#65292;&#35831;&#37325;&#35797;&#12290;</span>
            <button className="px-2.5 py-1 rounded-md border border-[#F0F0F0] text-xs text-[#555] hover:bg-gray-50 cursor-pointer">
              重新分析
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

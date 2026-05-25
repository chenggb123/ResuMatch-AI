'use client';

import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import type { Candidate } from '@/types';

interface ResumeListModalProps {
  open: boolean;
  onClose: () => void;
  taskName: string;
  resumes: Candidate[];
}

function scoreColor(s: number): string {
  if (s >= 85) return 'bg-[#E1F5EE] text-[#0F6E56]';
  if (s >= 60) return 'bg-[#FFF8E1] text-[#BA7517]';
  return 'bg-[#FCEBEB] text-[#A32D2D]';
}

function gradeBadge(grade: string) {
  const cls = 'inline-block rounded px-1.5 py-0.5 text-[11px] font-medium';
  switch (grade) {
    case 'recommended': return <span className={`${cls} bg-[#E1F5EE] text-[#2E8B66]`}>&#9733;推荐</span>;
    case 'pending': return <span className={`${cls} bg-[#FFF8E1] text-[#B8860B]`}>&#9678;待定</span>;
    case 'rejected': return <span className={`${cls} bg-[#FCEBEB] text-[#C53030]`}>&#10007;不推荐</span>;
    case 'error': return <span className={`${cls} bg-[#F0F0F0] text-[#666]`}>&#9888;异常</span>;
    default: return null;
  }
}

export default function ResumeListModal({ open, onClose, taskName, resumes }: ResumeListModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="" wide>
      <div>
        <div className="flex items-center gap-3 mb-5">
          <span className="text-2xl">📄</span>
          <div>
            <div className="text-lg font-semibold text-[#1A1A1A]">简历清单</div>
            <div className="text-xs text-[#888]">{taskName} — 共 {resumes.length} 份简历</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['#', '姓名', '当前/上家公司', '工作年限', '匹配分数', '等级', '解析状态', '操作'].map((h) => (
                  <th key={h} className="bg-[#F0FBF6] text-[#0F6E56] text-xs font-medium h-10 px-3 text-center first:text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resumes.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-[#888] text-sm">暂无简历数据</td>
                </tr>
              )}
              {resumes.map((c, i) => (
                <tr key={i} className="even:bg-[#FAFBF9]">
                  <td className="text-center h-12 px-3 border-b border-[#F0F0F0]">{i + 1}</td>
                  <td className="h-12 px-3 border-b border-[#F0F0F0] font-medium">{c.name}</td>
                  <td className="h-12 px-3 border-b border-[#F0F0F0] text-[#666]">{c.brief}</td>
                  <td className="text-center h-12 px-3 border-b border-[#F0F0F0] text-[#666]">—</td>
                  <td className="text-center h-12 px-3 border-b border-[#F0F0F0]">
                    {c.score > 0 ? (
                      <span className={`inline-block px-1.5 py-0.5 rounded font-medium ${scoreColor(c.score)}`}>{c.score}</span>
                    ) : '—'}
                  </td>
                  <td className="text-center h-12 px-3 border-b border-[#F0F0F0]">{gradeBadge(c.grade)}</td>
                  <td className="text-center h-12 px-3 border-b border-[#F0F0F0]">
                    <span className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium bg-[#E1F5EE] text-[#2E8B66]">
                      已完成
                    </span>
                  </td>
                  <td className="text-center h-12 px-3 border-b border-[#F0F0F0]">
                    <button className="text-xs text-[#0F6E56] bg-transparent border-none cursor-pointer hover:underline">
                      下载
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end gap-2 mt-5 pt-5 border-t border-[#F0F0F0]">
          <Button variant="primary" onClick={() => {}}>
            📥 打包下载全部
          </Button>
          <Button variant="secondary" onClick={onClose}>
            关闭
          </Button>
        </div>
      </div>
    </Modal>
  );
}

'use client';

import Link from 'next/link';
import type { Job } from '@/types';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="bg-white border border-[#F0F0F0] rounded-xl overflow-hidden transition-shadow hover:shadow-md hover:-translate-y-0.5 cursor-default">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-[#7FD1AE] to-[#C3EBDD]" />

      {/* Body */}
      <div className="p-5 pb-4">
        {/* Top row: title + salary pill */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link
            href={`/jd/${job.id}`}
            className="text-[#1A1A1A] text-base font-medium hover:text-[#7FD1AE] transition-colors"
          >
            {job.title}
          </Link>
          <span className="text-xs font-medium text-[#0F6E56] bg-[#F0FBF6] rounded-full px-2.5 py-0.5 flex-shrink-0">
            {job.salary}
          </span>
        </div>

        {/* Meta row: dept / location / time */}
        <div className="flex items-center gap-4 flex-wrap text-xs text-[#888] mb-2">
          <span>&#x1F3E2; {job.dept}</span>
          <span>&#x1F4CD; {job.location}</span>
          <span>&#x1F550; {job.created ?? job.report.time}</span>
        </div>

        {/* Brief description */}
        <p className="text-sm text-[#666] line-clamp-2 mb-3">{job.brief}</p>

        {/* Bottom: tags + detail button */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {job.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-[#F0F0F0] text-[#555] px-2 py-0.5 rounded text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            href={`/jd/${job.id}`}
            className="inline-flex items-center justify-center font-medium transition-colors cursor-pointer bg-white border border-[#E0E0E0] text-[#0F6E56] hover:bg-[#F0FBF6] rounded-lg px-3 py-1.5 text-xs"
          >
            查看详情
          </Link>
        </div>
      </div>

      {/* Resume stats bar */}
      <div className="px-5 pb-3 flex items-center gap-3 text-xs text-[#666]">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7FD1AE]" />
          {job.resumes.recommended} 推荐
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF9F27]" />
          {job.resumes.pending} 待定
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#bbb]" />
          {job.resumes.analyzed}/{job.resumes.total}
        </span>
      </div>
    </div>
  );
}

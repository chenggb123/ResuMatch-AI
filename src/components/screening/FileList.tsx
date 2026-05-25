'use client';

import type { FileItem } from '@/types';
import FileRow from './FileRow';

interface FileListProps {
  files: FileItem[];
  onDelete: (fileName: string) => void;
  onRetry: (fileName: string) => void;
}

export default function FileList({ files, onDelete, onRetry }: FileListProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-sm font-medium text-[#1A1A1A]">已上传文件</h3>
        <span className="bg-[#7FD1AE] text-white text-xs rounded-full px-2 py-0.5 leading-none">
          {files.length}
        </span>
      </div>
      <div className="max-h-[260px] overflow-y-auto file-list-scroll">
        {files.length > 0 ? (
          files.map((file) => (
            <FileRow
              key={file.name}
              name={file.name}
              status={file.status}
              onDelete={() => onDelete(file.name)}
              onRetry={() => onRetry(file.name)}
            />
          ))
        ) : (
          <p className="text-sm text-[#888] text-center py-8">暂无上传文件</p>
        )}
      </div>
    </div>
  );
}

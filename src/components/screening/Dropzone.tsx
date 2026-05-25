'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';

interface DropzoneProps {
  onFilesSelected: (files: FileList) => void;
}

export default function Dropzone({ onFilesSelected }: DropzoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(e.target.files);
    }
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`border-2 border-dashed border-[#7FD1AE] rounded-xl bg-[#F0FBF6] min-h-[240px] flex flex-col items-center justify-center p-10 text-center cursor-pointer transition-all duration-150 hover:bg-[#E1F5EE] hover:border-solid hover:scale-[1.02] ${
        isDragOver ? 'bg-[#E1F5EE] border-solid scale-[1.02]' : ''
      }`}
    >
      <div className="text-[48px] text-[#C3EBDD] mb-3 leading-none">📄</div>
      <p className="text-base font-medium text-[#1A1A1A] mb-1">拖拽文件到此处</p>
      <p className="text-sm text-[#888]">或点击选择文件</p>
      <p className="text-sm text-[#888] mt-2">支持 PDF、DOCX &#183; 单次最多 50 份</p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.docx"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

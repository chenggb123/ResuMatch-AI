import type { ReactNode } from 'react';

export interface TagProps {
  children: ReactNode;
  className?: string;
}

export interface TagPillProps {
  children: ReactNode;
  variant?: 'success' | 'fail';
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 bg-[#F0F0F0] text-[#555] px-2 py-0.5 rounded text-[10px] ${className ?? ''}`.trim()}
    >
      {children}
    </span>
  );
}

export function TagPill({ children, variant = 'success', className }: TagPillProps) {
  const variantStyle =
    variant === 'success'
      ? 'bg-[#E1F5EE] text-[#0F6E56]'
      : 'bg-[#F0F0F0] text-[#888]';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs ${variantStyle} ${className ?? ''}`.trim()}
    >
      {children}
    </span>
  );
}

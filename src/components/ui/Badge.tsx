import type { ReactNode } from 'react';

export interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'neutral';
  className?: string;
}

const variantStyles: Record<string, string> = {
  success: 'bg-[#E1F5EE] text-[#0F6E56]',
  warning: 'bg-[#FFF8E1] text-[#BA7517]',
  danger: 'bg-[#FCEBEB] text-[#A32D2D]',
  neutral: 'bg-[#F0F0F0] text-[#888]',
};

export default function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${variantStyles[variant]} ${className ?? ''}`.trim()}
    >
      {children}
    </span>
  );
}

import type { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  borderedAccent?: boolean;
  accentColor?: string;
}

export default function Card({
  children,
  className,
  hoverable,
  borderedAccent,
  accentColor = 'border-[#7FD1AE]',
}: CardProps) {
  return (
    <div
      className={`bg-white border border-[#F0F0F0] rounded-xl p-4 ${
        hoverable ? 'hover:shadow-md transition-shadow' : ''
      } ${borderedAccent ? `border-l-[3px] ${accentColor}` : ''} ${className ?? ''}`.trim()}
    >
      {children}
    </div>
  );
}

'use client';

import { useId } from 'react';

interface AppLogoProps {
  size?: number;
  className?: string;
}

export default function AppLogo({ size = 28, className = '' }: AppLogoProps) {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={`rounded-lg flex-shrink-0 ${className}`}
    >
      <rect width="28" height="28" rx="8" fill={`url(#${gradientId})`} />
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7FD1AE" />
          <stop offset="1" stopColor="#3EAA86" />
        </linearGradient>
      </defs>
      <circle cx="8" cy="8" r="2.5" fill="white" fillOpacity="0.95" />
      <circle cx="20" cy="6" r="2" fill="white" fillOpacity="0.95" />
      <circle cx="14" cy="16" r="3" fill="white" fillOpacity="0.95" />
      <circle cx="6" cy="21" r="2" fill="white" fillOpacity="0.95" />
      <circle cx="22" cy="20" r="2.5" fill="white" fillOpacity="0.95" />
      <line x1="8" y1="8" x2="20" y2="6" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="8" y1="8" x2="14" y2="16" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="20" y1="6" x2="14" y2="16" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="14" y1="16" x2="6" y2="21" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="14" y1="16" x2="22" y2="20" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
      <line x1="6" y1="21" x2="22" y2="20" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
    </svg>
  );
}

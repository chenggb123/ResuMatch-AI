'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles: Record<string, string> = {
  primary: 'bg-[#7FD1AE] text-white hover:bg-[#5BBF97]',
  secondary:
    'bg-white text-[#0F6E56] border border-[#C3EBDD] hover:border-[#7FD1AE] hover:bg-[#F0FBF6]',
  ghost: 'bg-transparent text-[#666] hover:text-[#0F6E56] hover:bg-[#F0FBF6]',
  danger:
    'bg-white text-[#E24B4A] border border-[#E24B4A] hover:bg-[#E24B4A] hover:text-white',
};

const sizeStyles: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-2.5 text-sm',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', disabled, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={`inline-flex items-center gap-1.5 rounded-lg transition-all duration-150 active:translate-y-px ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        } ${variantStyles[variant]} ${sizeStyles[size]} ${className ?? ''}`.trim()}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';

export default Button;

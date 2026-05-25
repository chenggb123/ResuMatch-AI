import {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  forwardRef,
} from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const baseClass =
  'bg-[#FAFBF9] border border-[#E0E0E0] rounded-lg focus:border-[#7FD1AE] focus:shadow-[0_0_0_3px_rgba(127,209,174,0.15)] focus:outline-none transition-all';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`${baseClass} h-10 px-3 w-full ${className ?? ''}`.trim()}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={`${baseClass} h-10 px-3 w-full appearance-none pr-8 ${className ?? ''}`.trim()}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 5l3 3 3-3' stroke='%23888' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '12px',
          backgroundPosition: 'right 12px center',
        }}
        {...props}
      >
        {children}
      </select>
    );
  },
);
Select.displayName = 'Select';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`${baseClass} w-full min-h-[240px] p-3 resize-y ${className ?? ''}`.trim()}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';

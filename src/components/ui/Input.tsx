import { type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export function Input({ label, error, helper, id, className, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'w-full px-4 py-2.5 border rounded-lg text-sm transition-all duration-150',
          'placeholder:text-slate-400',
          'focus:outline-none focus:ring-2 focus:ring-offset-0 focus:border-transparent',
          error
            ? 'border-red-300 focus:ring-red-500/30'
            : 'border-slate-200 focus:ring-zid-lavender-500/30 focus:border-zid-lavender-500',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      {helper && !error && <p className="text-xs text-slate-500">{helper}</p>}
    </div>
  );
}

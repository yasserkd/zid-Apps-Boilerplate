import { cn } from '@/utils/cn';

interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'neutral';
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

const variants = {
  success: 'bg-zid-emerald-50 text-zid-emerald-700 border-zid-emerald-200',
  warning: 'bg-zid-gold-50 text-zid-gold-700 border-zid-gold-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  neutral: 'bg-slate-50 text-slate-600 border-slate-200',
};

const dotColors = {
  success: 'bg-zid-emerald-400',
  warning: 'bg-zid-gold-400',
  error: 'bg-red-400',
  neutral: 'bg-slate-400',
};

export function Badge({ variant = 'neutral', children, dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border',
        variants[variant],
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />
      )}
      {children}
    </span>
  );
}

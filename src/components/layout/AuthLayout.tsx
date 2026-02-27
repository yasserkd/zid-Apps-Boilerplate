import { type ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-zid-lavender-50/30 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}

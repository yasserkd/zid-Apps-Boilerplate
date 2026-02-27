import { Spinner } from '@/components/ui';

export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-zid-lavender-50/30 flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-zid-lavender-500 to-zid-lavender-600 flex items-center justify-center shadow-lg shadow-zid-lavender-500/20 animate-pulse-soft">
        <span className="text-white font-bold text-xl">Z</span>
      </div>
      <Spinner size="lg" />
    </div>
  );
}

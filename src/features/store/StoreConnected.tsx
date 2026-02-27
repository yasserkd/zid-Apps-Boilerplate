import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/features/auth/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Spinner } from '@/components/ui';
import { ConnectedStoresCard } from './dashboard/ConnectedStoresCard';
import { WhatsIncludedCard } from './dashboard/WhatsIncludedCard';
import { NextStepsCard } from './dashboard/NextStepsCard';
import { QuickLinksCard } from './dashboard/QuickLinksCard';
import { ColorPaletteStrip } from './dashboard/ColorPaletteStrip';
import type { StoreSafe } from '@/types';

export function StoreConnected() {
  const [stores, setStores] = useState<StoreSafe[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const loadStores = async () => {
      try {
        const { data, error } = await supabase
          .from('stores_safe')
          .select('*')
          .eq('user_id', user?.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setStores(data || []);
      } catch (err) {
        console.error('Failed to load stores:', err);
      } finally {
        setLoading(false);
      }
    };

    loadStores();
  }, [user]);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-24">
          <Spinner size="lg" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Welcome to Your Zid App
          </h1>
          <p className="text-slate-500 mt-1">
            Everything is set up. Here's what's included and what to do next.
          </p>
        </div>

        {stores.length > 0 && <ConnectedStoresCard stores={stores} />}
        <WhatsIncludedCard />
        <NextStepsCard />
        <QuickLinksCard />
        <ColorPaletteStrip />
      </div>
    </AppLayout>
  );
}

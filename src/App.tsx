import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from '@/features/auth/AuthContext';
import { AuthForm } from '@/features/auth/AuthForm';
import { ConnectStore } from '@/features/store/ConnectStore';
import { StoreConnected } from '@/features/store/StoreConnected';
import { LoadingScreen } from '@/components/layout/LoadingScreen';
import { ToastProvider } from '@/contexts/ToastContext';
import { supabase } from '@/lib/supabase';

function AppContent() {
  const { user, loading } = useAuth();
  const [hasStore, setHasStore] = useState(false);
  const [checkingStore, setCheckingStore] = useState(true);

  useEffect(() => {
    if (!user) {
      setCheckingStore(false);
      return;
    }

    const checkForStores = async () => {
      try {
        const { data, error } = await supabase
          .from('stores_safe')
          .select('store_id')
          .eq('user_id', user.id)
          .limit(1);

        if (error) throw error;
        setHasStore(data !== null && data.length > 0);
      } catch (err) {
        console.error('Error checking stores:', err);
      } finally {
        setCheckingStore(false);
      }
    };

    checkForStores();
  }, [user]);

  if (loading || checkingStore) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <AuthForm />;
  }

  if (!hasStore) {
    return <ConnectStore onStoreConnected={() => setHasStore(true)} />;
  }

  return <StoreConnected />;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ToastProvider>
  );
}

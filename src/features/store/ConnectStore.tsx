import { useState, useEffect } from 'react';
import { Store, ExternalLink } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Card, CardBody, Button } from '@/components/ui';
import { Spinner } from '@/components/ui';

interface ConnectStoreProps {
  onStoreConnected: () => void;
}

export function ConnectStore({ onStoreConnected }: ConnectStoreProps) {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { showToast } = useToast();

  const handleConnect = () => {
    const clientId = import.meta.env.VITE_ZID_CLIENT_ID;

    if (!clientId) {
      showToast('error', 'App configuration error: Missing Zid Client ID');
      return;
    }

    if (!user?.id) {
      showToast('error', 'User not authenticated');
      return;
    }

    setLoading(true);
    const redirectUri = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/oauth-callback`;
    const state = btoa(JSON.stringify({ user_id: user.id, app_url: window.location.origin }));

    const authUrl = `https://oauth.zid.sa/oauth/authorize?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&state=${encodeURIComponent(state)}`;

    window.location.href = authUrl;
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get('success');
    const errorMsg = urlParams.get('error');

    if (success === 'true') {
      window.history.replaceState({}, document.title, '/');
      showToast('success', 'Store connected successfully');
      onStoreConnected();
    } else if (errorMsg) {
      showToast('error', decodeURIComponent(errorMsg));
      window.history.replaceState({}, document.title, '/');
    }
  }, []);

  if (loading) {
    return (
      <AuthLayout>
        <Card>
          <CardBody className="py-16">
            <div className="flex flex-col items-center justify-center gap-4">
              <Spinner size="lg" />
              <div className="text-center">
                <p className="text-slate-700 font-medium">Connecting your store...</p>
                <p className="text-slate-500 text-sm mt-1">Redirecting to Zid for authorization</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <Card>
        <CardBody className="pt-8 pb-8 px-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zid-lavender-500 to-zid-lavender-600 flex items-center justify-center shadow-lg shadow-zid-lavender-500/25">
              <Store className="w-7 h-7 text-white" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center text-slate-900 mb-1">
            Connect Your Store
          </h1>
          <p className="text-center text-slate-500 text-sm mb-8">
            Link your Zid store to get started
          </p>

          <Button
            onClick={handleConnect}
            loading={loading}
            className="w-full"
            size="lg"
          >
            Connect to Zid
            <ExternalLink className="w-4 h-4" />
          </Button>

          <div className="mt-6 p-4 rounded-xl bg-zid-lavender-50/60 border border-zid-lavender-100">
            <p className="text-sm text-zid-lavender-700 leading-relaxed">
              You will be redirected to Zid to log in and authorize this app to access your store data.
            </p>
          </div>
        </CardBody>
      </Card>
    </AuthLayout>
  );
}

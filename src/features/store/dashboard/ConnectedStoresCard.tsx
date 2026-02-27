import { CheckCircle, Store as StoreIcon } from 'lucide-react';
import { Card, CardBody, Badge } from '@/components/ui';
import { formatDate, getTokenStatus } from '@/utils/date';
import type { StoreSafe, TokenStatus } from '@/types';

const tokenStatusConfig: Record<TokenStatus, { variant: 'success' | 'warning' | 'error' | 'neutral'; label: string }> = {
  active: { variant: 'success', label: 'Active' },
  expiring: { variant: 'warning', label: 'Expiring Soon' },
  expired: { variant: 'error', label: 'Expired' },
  unknown: { variant: 'neutral', label: 'Unknown' },
};

interface ConnectedStoresCardProps {
  stores: StoreSafe[];
}

export function ConnectedStoresCard({ stores }: ConnectedStoresCardProps) {
  return (
    <Card>
      <CardBody className="pt-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-zid-emerald-50 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-zid-emerald-500" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Connected Stores</h2>
            <p className="text-xs text-slate-500">OAuth tokens stored securely server-side</p>
          </div>
        </div>

        <div className="space-y-3">
          {stores.map((store) => {
            const status = getTokenStatus(store.token_expiry);
            const config = tokenStatusConfig[status];
            return (
              <div
                key={store.store_id}
                className="flex items-center gap-3 p-4 bg-slate-50/80 rounded-xl border border-slate-100 transition-all hover:border-slate-200"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <StoreIcon className="w-4 h-4 text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 truncate">
                    {store.store_name || 'Zid Store'}
                  </p>
                  <p className="text-xs text-slate-400">
                    Connected {formatDate(store.created_at)}
                  </p>
                </div>
                <Badge variant={config.variant} dot>
                  {config.label}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}

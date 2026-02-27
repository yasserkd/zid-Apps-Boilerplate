export interface StoreSafe {
  store_id: string;
  store_name: string | null;
  user_id: string;
  token_expiry: string | null;
  webhook_id: string | null;
  created_at: string;
  updated_at: string;
}

export type TokenStatus = 'active' | 'expiring' | 'expired' | 'unknown';

import type { TokenStatus } from '@/types';

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getTokenStatus(expiry: string | null): TokenStatus {
  if (!expiry) return 'unknown';

  const now = Date.now();
  const expiryTime = new Date(expiry).getTime();
  const hoursUntilExpiry = (expiryTime - now) / (1000 * 60 * 60);

  if (hoursUntilExpiry <= 0) return 'expired';
  if (hoursUntilExpiry <= 24) return 'expiring';
  return 'active';
}

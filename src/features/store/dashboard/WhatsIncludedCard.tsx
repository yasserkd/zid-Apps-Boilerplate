import {
  Shield,
  Link2,
  Database,
  RefreshCw,
  LayoutGrid,
  Paintbrush,
} from 'lucide-react';
import { Card, CardBody } from '@/components/ui';

const features = [
  {
    icon: Shield,
    label: 'Supabase Auth',
    description: 'Email & password login, sessions, protected routes',
    bg: 'bg-zid-lavender-50',
    iconColor: 'text-zid-lavender-500',
  },
  {
    icon: Link2,
    label: 'Zid OAuth Flow',
    description: 'Full install flow with secure token exchange',
    bg: 'bg-zid-desert-50',
    iconColor: 'text-zid-desert-500',
  },
  {
    icon: Database,
    label: 'Secure Token Storage',
    description: 'RLS-protected tables with a safe read-only view',
    bg: 'bg-zid-sky-50',
    iconColor: 'text-zid-sky-600',
  },
  {
    icon: RefreshCw,
    label: 'Token Refresh',
    description: 'Edge function for automatic token renewal',
    bg: 'bg-zid-gold-50',
    iconColor: 'text-zid-gold-600',
  },
  {
    icon: LayoutGrid,
    label: 'UI Components',
    description: 'Button, Card, Input, Badge, Spinner ready to use',
    bg: 'bg-zid-emerald-50',
    iconColor: 'text-zid-emerald-600',
  },
  {
    icon: Paintbrush,
    label: 'Zid Design System',
    description: '6 brand color ramps, typography, and animations',
    bg: 'bg-zid-dates-50',
    iconColor: 'text-zid-dates-700',
  },
];

export function WhatsIncludedCard() {
  return (
    <Card>
      <CardBody className="pt-6">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">What's Included</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Everything that ships with this boilerplate
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 transition-all hover:border-slate-200 hover:shadow-sm"
            >
              <div className={`w-9 h-9 rounded-lg ${feature.bg} flex items-center justify-center shrink-0`}>
                <feature.icon className={`w-4.5 h-4.5 ${feature.iconColor}`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800">{feature.label}</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

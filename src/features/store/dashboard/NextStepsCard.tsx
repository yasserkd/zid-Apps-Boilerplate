import { Card, CardBody } from '@/components/ui';

const steps = [
  {
    number: 1,
    title: 'Build your main interface',
    description:
      'Open StoreConnected.tsx and replace this welcome page with your app\'s dashboard or primary view.',
  },
  {
    number: 2,
    title: 'Create edge functions for Zid API calls',
    description:
      'Proxy all Zid API requests through Supabase Edge Functions to keep tokens server-side. See the refresh-token function for a working example.',
  },
  {
    number: 3,
    title: 'Add database tables',
    description:
      'Create new tables with RLS enabled for your app\'s data. Use the apply_migration tool or write SQL migrations directly.',
  },
  {
    number: 4,
    title: 'Use the UI component library',
    description:
      'Import Button, Card, Input, Badge, and Spinner from @/components/ui. Extend the library as your app grows.',
  },
  {
    number: 5,
    title: 'Check ZID_RESOURCES.md',
    description:
      'Your single reference for brand colors, typography, API endpoints, authentication headers, and folder conventions.',
  },
];

export function NextStepsCard() {
  return (
    <Card>
      <CardBody className="pt-6">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">Next Steps</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Follow these steps to start building your app
          </p>
        </div>

        <div className="space-y-1">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="flex items-start gap-4 p-4 rounded-xl transition-colors hover:bg-slate-50/80 group"
            >
              <div className="w-8 h-8 rounded-lg bg-zid-lavender-50 border border-zid-lavender-100 flex items-center justify-center shrink-0 group-hover:bg-zid-lavender-100 transition-colors">
                <span className="text-sm font-bold text-zid-lavender-600">
                  {step.number}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-800">
                  {step.title}
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <div className="mt-3 border-b border-slate-100" />
                )}
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

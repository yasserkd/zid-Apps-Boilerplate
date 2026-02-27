import {
  BookOpen,
  Palette,
  LayoutDashboard,
  Code2,
  HelpCircle,
  FileText,
} from 'lucide-react';
import { Card, CardBody } from '@/components/ui';

const links = [
  {
    icon: BookOpen,
    label: 'Zid API Documentation',
    url: 'https://docs.zid.sa/',
    subtitle: 'docs.zid.sa',
  },
  {
    icon: Palette,
    label: 'Zid Brand Guide',
    url: 'https://brand.zid.sa/',
    subtitle: 'brand.zid.sa',
  },
  {
    icon: LayoutDashboard,
    label: 'Partner Dashboard',
    url: 'https://partner.zid.sa/',
    subtitle: 'partner.zid.sa',
  },
  {
    icon: Code2,
    label: 'Developer Portal',
    url: 'https://developers.zid.sa/',
    subtitle: 'developers.zid.sa',
  },
  {
    icon: HelpCircle,
    label: 'Partner Help Center',
    url: 'https://help-partner.zid.sa/',
    subtitle: 'help-partner.zid.sa',
  },
  {
    icon: FileText,
    label: 'ZID_RESOURCES.md',
    url: 'https://github.com',
    subtitle: 'Brand tokens, API reference, folder conventions',
  },
];

export function QuickLinksCard() {
  return (
    <Card>
      <CardBody className="pt-6">
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">Quick Links</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Resources to help you build on Zid
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 hover:border-zid-lavender-200 hover:bg-zid-lavender-50/30 transition-all group"
            >
              <link.icon className="w-5 h-5 text-slate-400 group-hover:text-zid-lavender-500 transition-colors shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                  {link.label}
                </p>
                <p className="text-xs text-slate-400 truncate">{link.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}

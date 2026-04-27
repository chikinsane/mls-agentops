import { RefreshCw, AlertTriangle } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';

const ALERTS = [
  { id: 'l1', title: 'GDPR for People Managers', daysToExpiry: 14, kind: 'regulatory', engagement: 78 },
  { id: 'l2', title: 'Cyber Foundations 2025', daysToExpiry: 22, kind: 'regulatory', engagement: 88 },
  { id: 'l3', title: 'Anti-Bribery & Corruption', daysToExpiry: 38, kind: 'regulatory', engagement: 92 },
  { id: 'l4', title: 'AI Foundations · Q1 module', daysToExpiry: 64, kind: 'staleness', engagement: 41 },
  { id: 'l5', title: 'SOX Awareness', daysToExpiry: 91, kind: 'regulatory', engagement: 84 },
  { id: 'l6', title: 'Climate Risk Primer', daysToExpiry: 124, kind: 'staleness', engagement: 38 },
];

const tier = (d: number) => d < 30 ? '#EF4444' : d < 90 ? '#F59E0B' : '#10B981';

export function ContentLifecycle() {
  return (
    <div>
      <PageHeader
        eyebrow="Content · Lifecycle"
        title="Lifecycle Alerts"
        subtitle="Items approaching staleness, regulatory expiry, or engagement decay. Trigger refresh, archive, or retire workflows."
      />
      <div className="space-y-2">
        {ALERTS.map((a) => (
          <div key={a.id} className="glass p-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${tier(a.daysToExpiry)}1a`, border: `1px solid ${tier(a.daysToExpiry)}33` }}>
              <AlertTriangle className="w-4 h-4" style={{ color: tier(a.daysToExpiry) }} />
            </div>
            <div className="flex-1">
              <div className="font-medium text-[13.5px]">{a.title}</div>
              <div className="text-[11.5px] text-muted capitalize mt-0.5">{a.kind} · engagement {a.engagement}%</div>
            </div>
            <div className="text-right">
              <div className="font-display text-xl font-bold" style={{ color: tier(a.daysToExpiry) }}>{a.daysToExpiry}d</div>
              <div className="text-[10.5px] text-muted">to expiry</div>
            </div>
            <button className="btn-primary btn"><RefreshCw className="w-3.5 h-3.5" /> Trigger refresh</button>
          </div>
        ))}
      </div>
    </div>
  );
}

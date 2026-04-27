import { PageHeader } from '@/components/shared/PageHeader';
import { RefreshCw, Database } from 'lucide-react';
import { PIPELINES } from '@/data/fixtures';
import { formatNumber } from '@/lib/cn';

const STATUS = {
  healthy: { color: '#10B981', label: 'Healthy' },
  degraded: { color: '#F59E0B', label: 'Degraded' },
  failed: { color: '#EF4444', label: 'Failed' },
};

export function MISPipelines() {
  return (
    <div>
      <PageHeader
        eyebrow="MIS · Pipelines"
        title="Pipeline Health Monitor"
        subtitle="Live status, latency, and data quality across every connected source."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {PIPELINES.map((p) => {
          const s = STATUS[p.status];
          return (
            <div key={p.id} className="glass p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: s.color + '1a', border: `1px solid ${s.color}33` }}>
                    <Database className="w-4 h-4" style={{ color: s.color }} />
                  </div>
                  <div>
                    <div className="font-display text-[13.5px] font-semibold">{p.name}</div>
                    <div className="text-[11px] text-muted font-mono">{p.source}</div>
                  </div>
                </div>
                <span className="chip text-[10px]" style={{ color: s.color, borderColor: s.color + '55' }}>
                  {s.label}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="text-center">
                  <div className="text-[10.5px] text-muted">Records / day</div>
                  <div className="font-mono text-[12.5px] mt-0.5">{formatNumber(p.recordsToday)}</div>
                </div>
                <div className="text-center">
                  <div className="text-[10.5px] text-muted">Latency</div>
                  <div className="font-mono text-[12.5px] mt-0.5">{p.latencyMs}ms</div>
                </div>
                <div className="text-center">
                  <div className="text-[10.5px] text-muted">DQ</div>
                  <div className="font-mono text-[12.5px] mt-0.5" style={{ color: p.qualityScore >= 95 ? '#10B981' : '#F59E0B' }}>{p.qualityScore}</div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-soft text-[11px] text-muted">
                <span>Last sync {p.lastSync}</span>
                <button className="flex items-center gap-1 hover:text-[var(--text-primary)]"><RefreshCw className="w-3 h-3" /> Re-sync</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { PageHeader } from '@/components/shared/PageHeader';
import { VENDORS } from '@/data/fixtures';
import { formatCurrency } from '@/lib/cn';

const status = {
  active: { color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
  expiring: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  expired: { color: '#EF4444', bg: 'rgba(239,68,68,0.15)' },
  renewal: { color: '#A78BFA', bg: 'rgba(167,139,250,0.15)' },
};

export function VendorDirectory() {
  return (
    <div>
      <PageHeader eyebrow="Vendor · Directory" title="Vendor Directory" subtitle="Each vendor scored on health, SLA, and NPS. Click to drill in." />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {VENDORS.map((v) => {
          const s = status[v.contractStatus];
          return (
            <div key={v.id} className="glass p-5 hover:-translate-y-0.5 transition">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-display text-[15px] font-semibold">{v.name}</div>
                  <div className="text-[11.5px] text-muted">{v.category}</div>
                </div>
                <span className="chip text-[10px] capitalize" style={{ color: s.color, borderColor: s.color + '55', background: s.bg }}>
                  {v.contractStatus}
                </span>
              </div>
              <div className="mb-3">
                <div className="flex items-center justify-between text-[10.5px] text-muted mb-1">
                  <span>Health</span><span className="font-mono">{v.healthScore}</span>
                </div>
                <div className="h-1.5 rounded-full bg-card overflow-hidden">
                  <div className="h-full" style={{ width: `${v.healthScore}%`, background: v.healthScore >= 80 ? '#10B981' : v.healthScore >= 70 ? '#F59E0B' : '#EF4444' }} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div><div className="text-[10.5px] text-muted">Spend YTD</div><div className="font-mono text-[12px] mt-0.5">{formatCurrency(v.spendYTD)}</div></div>
                <div><div className="text-[10.5px] text-muted">SLA</div><div className="font-mono text-[12px] mt-0.5">{v.slaCompliance}%</div></div>
                <div><div className="text-[10.5px] text-muted">NPS</div><div className="font-mono text-[12px] mt-0.5">+{v.npsAvg}</div></div>
              </div>
              <div className="mt-3 pt-3 border-t border-soft text-[11px] text-muted flex justify-between">
                <span>Last activity {v.lastActivity}</span>
                <span>Expires {v.contractExpiry}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

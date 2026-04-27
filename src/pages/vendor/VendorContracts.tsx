import { Calendar, FileText } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { VENDORS } from '@/data/fixtures';
import { formatCurrency } from '@/lib/cn';

const daysUntil = (iso: string) => Math.floor((new Date(iso).getTime() - Date.now()) / 86_400_000);

export function VendorContracts() {
  return (
    <div>
      <PageHeader
        eyebrow="Vendor · Contracts"
        title="Contract Tracker"
        subtitle="Renewal pipeline, AI contract summaries, SLA & obligation tracking."
        actions={<><button className="btn"><Calendar className="w-3.5 h-3.5" /> Calendar view</button></>}
      />
      <div className="glass overflow-hidden">
        <table className="w-full text-[13px]">
          <thead className="border-b border-soft text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Vendor</th>
              <th className="text-left px-4 py-3 font-medium">Category</th>
              <th className="text-left px-4 py-3 font-medium">Annual value</th>
              <th className="text-left px-4 py-3 font-medium">SLA</th>
              <th className="text-left px-4 py-3 font-medium">Expires</th>
              <th className="text-left px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {VENDORS.map((v) => {
              const d = daysUntil(v.contractExpiry);
              const color = d < 30 ? '#EF4444' : d < 90 ? '#F59E0B' : '#10B981';
              return (
                <tr key={v.id} className="border-b border-soft/50 hover:bg-card-hover">
                  <td className="px-4 py-3 font-medium">{v.name}</td>
                  <td className="px-4 py-3 text-secondary">{v.category}</td>
                  <td className="px-4 py-3 font-mono">{formatCurrency(v.spendYTD * 1.4)}</td>
                  <td className="px-4 py-3 font-mono">{v.slaCompliance}%</td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-[12px]" style={{ color }}>{d}d</span>
                    <span className="text-[10.5px] text-muted ml-2">({v.contractExpiry})</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="btn !text-[11px] !py-1.5"><FileText className="w-3 h-3" /> Summary</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

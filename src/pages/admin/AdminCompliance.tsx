import { PageHeader } from '@/components/shared/PageHeader';
import { Zap } from 'lucide-react';

const PROGRAMMES = ['Cyber', 'GDPR', 'Risk', 'Conduct', 'A&BC', 'AI Ethics'];
const DEPTS = ['Risk', 'Tech', 'Ops', 'Sales', 'Legal', 'Mkt', 'Finance', 'HR'];

const data: Record<string, Record<string, number>> = DEPTS.reduce((acc, d, di) => {
  acc[d] = PROGRAMMES.reduce((p, prog, pi) => {
    p[prog] = Math.round(60 + ((di * 7 + pi * 13) % 40));
    return p;
  }, {} as Record<string, number>);
  return acc;
}, {} as Record<string, Record<string, number>>);

const cell = (n: number) => n >= 95 ? '#10B981' : n >= 85 ? '#A3D27D' : n >= 75 ? '#F59E0B' : '#EF4444';

export function AdminCompliance() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin · Compliance"
        title="Compliance Tracker"
        subtitle="Heatmap of completion % across departments × programmes. Click a cell to see the learner list and trigger auto-escalation."
        actions={<button className="btn-primary btn"><Zap className="w-3.5 h-3.5" /> Auto-escalate &lt; 80%</button>}
      />

      <div className="glass p-5 overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead>
            <tr>
              <th className="text-left px-3 py-2 text-[11px] uppercase tracking-wider text-muted"></th>
              {PROGRAMMES.map((p) => (
                <th key={p} className="text-center px-3 py-2 text-[11px] uppercase tracking-wider text-muted">{p}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DEPTS.map((d) => {
              const row = data[d];
              const avg = Math.round(Object.values(row).reduce((a, b) => a + b, 0) / PROGRAMMES.length);
              return (
                <tr key={d}>
                  <td className="px-3 py-2 font-medium">{d}</td>
                  {PROGRAMMES.map((p) => {
                    const v = row[p];
                    return (
                      <td key={p} className="px-1.5 py-1.5">
                        <div className="text-center rounded-md py-2 cursor-pointer hover:scale-105 transition" style={{ background: cell(v) + '33', border: `1px solid ${cell(v)}66`, color: cell(v) }}>
                          <span className="font-mono text-[12px] font-medium">{v}%</span>
                        </div>
                      </td>
                    );
                  })}
                  <td className="px-3 py-2 font-mono text-[12px]" style={{ color: cell(avg) }}>{avg}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex items-center gap-3 text-[11px] text-muted mt-4">
          <span>Legend:</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ background: '#EF4444' + '55' }} />&lt; 75%</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ background: '#F59E0B' + '55' }} />75–85%</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ background: '#10B981' + '55' }} />≥ 85%</span>
        </div>
      </div>
    </div>
  );
}

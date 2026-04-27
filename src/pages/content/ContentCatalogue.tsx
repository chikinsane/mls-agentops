import { useState } from 'react';
import { Search, Download, Filter } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { CONTENT_QUEUE } from '@/data/fixtures';

const ALL = [
  ...CONTENT_QUEUE,
  // a few "approved" extras
  { id: 'c10', title: 'Foundations of Coaching', source: 'Aurora Coaching', cqi: 91, tags: ['Coaching'], audienceFit: 88, duration: '3h', format: 'course' as const, status: 'approved' as const, freshness: 92 },
  { id: 'c11', title: 'Risk-Aware Decision Making', source: 'Reuters Risk Academy', cqi: 88, tags: ['Risk', 'Decision'], audienceFit: 84, duration: '90m', format: 'course' as const, status: 'approved' as const, freshness: 88 },
  { id: 'c12', title: 'Generative AI Ethics Primer', source: 'Internal · Ethics', cqi: 86, tags: ['AI', 'Ethics'], audienceFit: 90, duration: '20m', format: 'microlearning' as const, status: 'approved' as const, freshness: 95 },
];

export function ContentCatalogue() {
  const [q, setQ] = useState('');
  const filtered = ALL.filter((c) =>
    !q || c.title.toLowerCase().includes(q.toLowerCase()) || c.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <PageHeader
        eyebrow="Content · Catalogue"
        title="Content Catalogue"
        subtitle="Every approved item, with metadata, freshness score, and usage signal."
        actions={<><button className="btn"><Filter className="w-3.5 h-3.5" /> Filters</button><button className="btn"><Download className="w-3.5 h-3.5" /> Export CSV</button></>}
      />

      <div className="glass p-3 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or tag…"
            className="w-full bg-card border border-soft rounded-lg pl-9 pr-3 py-2 text-[13px] focus:outline-none focus:border-[var(--border-card-hover)]" />
        </div>
      </div>

      <div className="glass overflow-hidden">
        <table className="w-full text-[13px]">
          <thead className="border-b border-soft text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Title</th>
              <th className="text-left px-4 py-3 font-medium">Format</th>
              <th className="text-left px-4 py-3 font-medium">Source</th>
              <th className="text-left px-4 py-3 font-medium">CQI</th>
              <th className="text-left px-4 py-3 font-medium">Freshness</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-soft/50 hover:bg-card-hover transition">
                <td className="px-4 py-3">
                  <div className="font-medium">{c.title}</div>
                  <div className="text-[11px] text-muted mt-0.5">{c.tags.join(' · ')}</div>
                </td>
                <td className="px-4 py-3 text-secondary capitalize">{c.format}</td>
                <td className="px-4 py-3 text-secondary">{c.source}</td>
                <td className="px-4 py-3 font-mono">{c.cqi}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full bg-card overflow-hidden">
                      <div className="h-full" style={{ width: `${c.freshness}%`, background: c.freshness >= 80 ? '#10B981' : c.freshness >= 60 ? '#F59E0B' : '#EF4444' }} />
                    </div>
                    <span className="font-mono text-[11px]">{c.freshness}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="chip text-[10px] capitalize" style={{ color: c.status === 'approved' ? '#10B981' : '#A78BFA', borderColor: c.status === 'approved' ? 'rgba(16,185,129,0.4)' : 'rgba(167,139,250,0.4)' }}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

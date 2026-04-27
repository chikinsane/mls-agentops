import { PageHeader } from '@/components/shared/PageHeader';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ThumbsUp, ThumbsDown, MessageCircle } from 'lucide-react';

const trend = [
  { d: 'Jan', nps: 38 }, { d: 'Feb', nps: 42 }, { d: 'Mar', nps: 49 },
  { d: 'Apr', nps: 56 }, { d: 'May', nps: 58 },
];

const POSITIVE = [
  { theme: 'Facilitator quality', mentions: 142, lift: 7 },
  { theme: 'Real-world relevance', mentions: 96, lift: 5 },
  { theme: 'Application support', mentions: 64, lift: 4 },
];

const IMPROVEMENT = [
  { theme: 'Session pacing (cohort 14/15)', mentions: 48, lift: -3 },
  { theme: 'Pre-work load', mentions: 32, lift: -2 },
];

const DETRACTORS = [
  { name: 'Adams, J.', cohort: 'Cohort 14', score: 4, comment: 'Pacing too fast in week 3.' },
  { name: 'Yamamoto, K.', cohort: 'Cohort 15', score: 3, comment: 'Pre-work didn\'t prep for the workshop.' },
  { name: 'Müller, P.', cohort: 'Cohort 14', score: 5, comment: 'Want more region-specific examples.' },
];

export function AdminNPS() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin · NPS Intelligence"
        title="NPS & Feedback Intelligence"
        subtitle="Live NPS, AI-clustered themes, and detractor outreach lists from the NPS Analytics + Sentiment agents."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="glass p-6 text-center">
          <div className="text-[11px] uppercase tracking-wider text-muted mb-2">NPS · 90 days</div>
          <div className="font-display text-6xl font-bold gradient-text mb-1">+58</div>
          <div className="text-[12px]" style={{ color: '#10B981' }}>+9 vs Jan</div>
        </div>
        <div className="glass p-5 lg:col-span-2">
          <h3 className="font-display text-[14px] font-semibold mb-3">Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trend}>
              <XAxis dataKey="d" stroke="var(--text-muted)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis stroke="var(--text-muted)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-card)', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="nps" stroke="#A78BFA" strokeWidth={2.5} dot={{ r: 3, fill: '#A78BFA' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <div className="glass p-5">
          <h3 className="font-display text-[14px] font-semibold mb-3 flex items-center gap-2">
            <ThumbsUp className="w-4 h-4" style={{ color: '#10B981' }} /> Positive themes
          </h3>
          {POSITIVE.map((p) => (
            <div key={p.theme} className="flex items-center justify-between py-2 border-b border-soft/50 last:border-0">
              <span className="text-[13px]">{p.theme}</span>
              <span className="text-[11.5px] text-muted"><span className="font-mono mr-2">{p.mentions}</span><span style={{ color: '#10B981' }}>+{p.lift}</span></span>
            </div>
          ))}
        </div>
        <div className="glass p-5">
          <h3 className="font-display text-[14px] font-semibold mb-3 flex items-center gap-2">
            <ThumbsDown className="w-4 h-4" style={{ color: '#F59E0B' }} /> Improvement themes
          </h3>
          {IMPROVEMENT.map((p) => (
            <div key={p.theme} className="flex items-center justify-between py-2 border-b border-soft/50 last:border-0">
              <span className="text-[13px]">{p.theme}</span>
              <span className="text-[11.5px] text-muted"><span className="font-mono mr-2">{p.mentions}</span><span style={{ color: '#EF4444' }}>{p.lift}</span></span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass p-5">
        <h3 className="font-display text-[14px] font-semibold mb-3 flex items-center gap-2">
          <MessageCircle className="w-4 h-4" style={{ color: '#A78BFA' }} /> Detractor outreach list
        </h3>
        {DETRACTORS.map((d) => (
          <div key={d.name} className="flex items-center gap-3 py-3 border-b border-soft/50 last:border-0">
            <div className="w-8 h-8 rounded-full" style={{ background: 'var(--orbit-grad)' }} />
            <div className="flex-1">
              <div className="text-[13px] font-medium">{d.name}</div>
              <div className="text-[11px] text-muted">{d.cohort} · score {d.score}/10</div>
            </div>
            <div className="text-[12px] text-secondary max-w-md">"{d.comment}"</div>
            <button className="btn !text-[11px]">Draft outreach</button>
          </div>
        ))}
      </div>
    </div>
  );
}

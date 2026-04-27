import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Activity, AlertTriangle, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ReferenceLine, ResponsiveContainer, Tooltip } from 'recharts';
import { PageHeader } from '@/components/shared/PageHeader';
import { Sparkline } from '@/components/shared/Sparkline';
import { KPIS, DOMAIN_SUMMARIES, ACTIVITY_FEED, ANOMALIES, HITL_TASKS } from '@/data/fixtures';
import { domainColor, relativeTime, cn } from '@/lib/cn';

const npsTrend = [
  { d: 'Feb 1', nps: 38, benchmark: 35 }, { d: 'Feb 15', nps: 42, benchmark: 36 },
  { d: 'Mar 1', nps: 46, benchmark: 36 }, { d: 'Mar 15', nps: 49, benchmark: 37 },
  { d: 'Apr 1', nps: 53, benchmark: 38 }, { d: 'Apr 15', nps: 56, benchmark: 38 },
  { d: 'Apr 28', nps: 58, benchmark: 39 },
];

const compliance = [
  { dept: 'Risk', pct: 96 }, { dept: 'Tech', pct: 92 },
  { dept: 'Ops', pct: 88 }, { dept: 'Sales', pct: 78 },
  { dept: 'Legal', pct: 95 }, { dept: 'Mkt', pct: 71 },
  { dept: 'Finance', pct: 90 }, { dept: 'HR', pct: 94 },
];

export function CommandCentre() {
  return (
    <div>
      <PageHeader
        eyebrow="Command Centre"
        title="Operational state of the swarm"
        subtitle="Live across content, vendor, learning admin, MIS, and analytics. Updated every 60 seconds."
        actions={
          <>
            <button className="btn">
              <Sparkles className="w-3.5 h-3.5" style={{ color: '#A78BFA' }} /> Ask Orbit
            </button>
            <Link to="/agents/hitl" className="btn-primary btn">
              <ShieldAlert className="w-3.5 h-3.5" /> Review HITL
            </Link>
          </>
        }
      />

      {/* HITL banner */}
      {HITL_TASKS.length > 0 && (
        <div className="glass mb-6 p-4 flex items-center gap-4 border-l-2" style={{ borderLeftColor: '#F59E0B', background: 'linear-gradient(90deg, rgba(245,158,11,0.07), transparent 60%)' }}>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
            <AlertTriangle className="w-5 h-5" style={{ color: '#F59E0B' }} />
          </div>
          <div className="flex-1">
            <div className="font-medium text-[13.5px]">{HITL_TASKS.length} HITL tasks awaiting review</div>
            <div className="text-[12px] text-secondary">{HITL_TASKS.filter((t) => t.priority === 'critical').length} critical · {HITL_TASKS.filter((t) => t.priority === 'high').length} high · oldest {relativeTime(HITL_TASKS[HITL_TASKS.length - 1].createdAt)}</div>
          </div>
          <Link to="/agents/hitl" className="btn-primary btn">
            Open queue <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {KPIS.map((k) => (
          <div key={k.id} className="glass p-4 hover:-translate-y-0.5 transition-all">
            <div className="text-[11px] uppercase tracking-wider text-muted mb-1.5">{k.label}</div>
            <div className="flex items-end justify-between gap-2">
              <div>
                <div className="font-display text-[26px] font-bold leading-none">{k.value}</div>
                <div className={cn('text-[11.5px] mt-1.5 font-medium flex items-center gap-1', k.delta >= 0 ? 'text-rag-green' : 'text-rag-red')}
                  style={{ color: k.delta >= 0 ? '#10B981' : '#EF4444' }}>
                  {k.delta >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(k.delta)}%
                </div>
              </div>
              <Sparkline data={k.trend} color={k.delta >= 0 ? '#A78BFA' : '#EF4444'} width={80} height={32} />
            </div>
          </div>
        ))}
      </div>

      {/* Domain health cards */}
      <h2 className="font-display text-lg font-semibold mb-3">Domains</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 mb-7">
        {DOMAIN_SUMMARIES.map((d) => (
          <Link key={d.id} to={`/${d.id === 'admin' ? 'admin' : d.id === 'mis' ? 'mis' : d.id === 'analytics' ? 'analytics' : d.id === 'vendor' ? 'vendors' : d.id}`}
            className="glass p-4 hover:-translate-y-0.5 transition-all group block">
            <div className="flex items-center justify-between mb-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${d.color}1a`, border: `1px solid ${d.color}33` }}>
                <Activity className="w-4 h-4" style={{ color: d.color }} />
              </div>
              <span className="chip" style={{ color: d.status === 'green' ? '#10B981' : d.status === 'amber' ? '#F59E0B' : '#EF4444', borderColor: d.status === 'green' ? 'rgba(16,185,129,0.4)' : d.status === 'amber' ? 'rgba(245,158,11,0.4)' : 'rgba(239,68,68,0.4)' }}>
                {d.status.toUpperCase()}
              </span>
            </div>
            <div className="font-display text-[15px] font-semibold mb-0.5">{d.name}</div>
            <div className="text-[11.5px] text-muted mb-3">{d.tagline}</div>
            <div className="flex items-end justify-between gap-2 mb-3">
              <div>
                <div className="text-[10.5px] text-muted">{d.keyMetric.label}</div>
                <div className="font-display text-lg font-bold" style={{ color: d.color }}>{d.keyMetric.value}</div>
              </div>
              <div className="text-right">
                <div className="text-[10.5px] text-muted">Active</div>
                <div className="font-mono text-[13px]">{d.activeAgents} / {d.agentCount}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: d.agentCount }).map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: i < d.activeAgents ? d.color : 'var(--border-card)' }} />
              ))}
            </div>
            <div className="mt-3 text-[11px] text-muted truncate">{d.lastAction}</div>
          </Link>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-7">
        <div className="glass p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-[15px]">NPS · 90-day trend</h3>
              <p className="text-[11.5px] text-muted">vs industry benchmark</p>
            </div>
            <span className="chip" style={{ color: '#10B981', borderColor: 'rgba(16,185,129,0.4)' }}>+58</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={npsTrend} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="npsg" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <XAxis dataKey="d" stroke="var(--text-muted)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis stroke="var(--text-muted)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-card)', borderRadius: 8, fontSize: 12 }} />
              <ReferenceLine y={39} stroke="#94A3B8" strokeDasharray="3 3" />
              <Line type="monotone" dataKey="benchmark" stroke="#94A3B8" strokeWidth={1} strokeDasharray="3 3" dot={false} />
              <Line type="monotone" dataKey="nps" stroke="url(#npsg)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-[15px]">Compliance %</h3>
              <p className="text-[11.5px] text-muted">vs target 90%</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={compliance} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
              <XAxis dataKey="dept" stroke="var(--text-muted)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis stroke="var(--text-muted)" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-card)', borderRadius: 8, fontSize: 12 }} />
              <ReferenceLine y={90} stroke="#A855F7" strokeDasharray="3 3" />
              <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
                {compliance.map((c, i) => (
                  <rect key={i} fill={c.pct < 80 ? '#EF4444' : c.pct < 90 ? '#F59E0B' : '#10B981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity & anomalies */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="glass p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">Agent activity</h3>
            <span className="chip"><span className="dot running" /> Live</span>
          </div>
          <div className="space-y-2 -mx-2">
            {ACTIVITY_FEED.slice(0, 8).map((a) => (
              <div key={a.id} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-card-hover">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: domainColor(a.domain) }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-medium truncate">{a.action}</div>
                  <div className="text-[10.5px] text-muted">{a.agentName} · {relativeTime(a.timestamp)}</div>
                </div>
                <span className="chip text-[10px]" style={{
                  color: a.result === 'success' ? '#10B981' : a.result === 'escalated' ? '#F59E0B' : '#EF4444',
                  borderColor: a.result === 'success' ? 'rgba(16,185,129,0.3)' : a.result === 'escalated' ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)'
                }}>
                  {a.result}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">Anomalies</h3>
            <Link to="/mis/anomalies" className="text-[11px] text-muted hover:text-[var(--text-primary)]">View all →</Link>
          </div>
          <div className="space-y-2">
            {ANOMALIES.filter((a) => !a.acknowledged).slice(0, 4).map((a) => (
              <div key={a.id} className="glass p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium truncate">{a.metric}</span>
                  <span className="chip text-[10px]" style={{
                    color: a.severity === 'critical' ? '#EF4444' : a.severity === 'high' ? '#F59E0B' : a.severity === 'medium' ? '#A78BFA' : '#94A3B8',
                    borderColor: a.severity === 'critical' ? 'rgba(239,68,68,0.4)' : a.severity === 'high' ? 'rgba(245,158,11,0.4)' : 'rgba(167,139,250,0.4)'
                  }}>{a.severity}</span>
                </div>
                <div className="text-[11.5px] text-secondary mt-1 line-clamp-2">{a.explanation}</div>
                <div className="text-[10px] text-muted mt-1.5">{a.detectedAt} · {a.delta}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

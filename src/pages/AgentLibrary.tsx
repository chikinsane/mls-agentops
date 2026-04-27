import { useMemo, useState } from 'react';
import { Search, Filter, LayoutGrid, List, Sparkles } from 'lucide-react';
import { AGENTS } from '@/data/agents';
import { AgentCard } from '@/components/agents/AgentCard';
import { PageHeader } from '@/components/shared/PageHeader';
import type { Agent, AgentDomain, AgentMode, AgentLevel } from '@/types';
import { cn, domainColor } from '@/lib/cn';

const DOMAINS: { id: AgentDomain | 'all'; name: string }[] = [
  { id: 'all', name: 'All Domains' },
  { id: 'content', name: 'Content' },
  { id: 'vendor', name: 'Vendor' },
  { id: 'admin', name: 'Learning Admin' },
  { id: 'mis', name: 'MIS' },
  { id: 'analytics', name: 'Analytics' },
  { id: 'platform', name: 'Platform' },
];

const MODES: { id: AgentMode | 'all'; name: string }[] = [
  { id: 'all', name: 'All Modes' },
  { id: 'automation', name: 'Automate' },
  { id: 'augmentation', name: 'Augment' },
  { id: 'amplification', name: 'Amplify' },
  { id: 'analytics', name: 'Analyse' },
];

const LEVELS: { id: AgentLevel | 'all'; name: string }[] = [
  { id: 'all', name: 'All Levels' },
  { id: 'orchestrator', name: 'Orchestrators' },
  { id: 'specialist', name: 'Specialists' },
  { id: 'sub-agent', name: 'Sub-agents' },
];

export function AgentLibrary() {
  const [q, setQ] = useState('');
  const [domain, setDomain] = useState<AgentDomain | 'all'>('all');
  const [mode, setMode] = useState<AgentMode | 'all'>('all');
  const [level, setLevel] = useState<AgentLevel | 'all'>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    return AGENTS.filter((a) => {
      if (domain !== 'all' && a.domain !== domain) return false;
      if (mode !== 'all' && a.mode !== mode) return false;
      if (level !== 'all' && a.level !== level) return false;
      if (q) {
        const t = q.toLowerCase();
        return (
          a.name.toLowerCase().includes(t) ||
          a.description.toLowerCase().includes(t) ||
          a.capabilities.some((c) => c.toLowerCase().includes(t))
        );
      }
      return true;
    });
  }, [q, domain, mode, level]);

  const grouped = useMemo(() => {
    const m: Record<string, Agent[]> = {};
    filtered.forEach((a) => {
      (m[a.domain] ||= []).push(a);
    });
    return m;
  }, [filtered]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: AGENTS.length };
    AGENTS.forEach((a) => {
      c[a.domain] = (c[a.domain] || 0) + 1;
    });
    return c;
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="Library · 67 agents"
        title="The Agent Library"
        subtitle="A catalogue of every specialist, orchestrator, and sub-agent in the MLS-AgentOps swarm. Browse by domain, mode, or level. Each agent ships with a system prompt, decision rules, and a confidence-tuned escalation path."
        actions={
          <>
            <div className="chip" style={{ borderColor: 'rgba(167,139,250,0.4)' }}>
              <Sparkles className="w-3 h-3" style={{ color: '#A78BFA' }} />
              <span>Live</span>
            </div>
          </>
        }
      />

      {/* Hero stats */}
      <div className="glass p-5 mb-6 grid grid-cols-2 md:grid-cols-6 gap-4">
        <Stat label="Total Agents" value="67" hex="#A78BFA" />
        <Stat label="Content" value={String(counts.content || 0)} hex={domainColor('content')} />
        <Stat label="Vendor" value={String(counts.vendor || 0)} hex={domainColor('vendor')} />
        <Stat label="Admin" value={String(counts.admin || 0)} hex={domainColor('admin')} />
        <Stat label="MIS" value={String(counts.mis || 0)} hex={domainColor('mis')} />
        <Stat label="Analytics" value={String(counts.analytics || 0)} hex={domainColor('analytics')} />
      </div>

      {/* Filters bar */}
      <div className="glass p-3 mb-6 flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search agents, capabilities, decision rules…"
            className="w-full bg-card border border-soft rounded-lg pl-9 pr-3 py-2 text-[13px] focus:outline-none focus:border-[var(--border-card-hover)]"
          />
        </div>
        <Pills label="Domain" options={DOMAINS} value={domain} onChange={(v) => setDomain(v as AgentDomain | 'all')} />
        <Pills label="Mode" options={MODES} value={mode} onChange={(v) => setMode(v as AgentMode | 'all')} />
        <Pills label="Level" options={LEVELS} value={level} onChange={(v) => setLevel(v as AgentLevel | 'all')} />
        <div className="flex border border-soft rounded-lg overflow-hidden ml-auto">
          <button
            onClick={() => setView('grid')}
            className={cn('px-2.5 py-2 text-xs', view === 'grid' ? 'bg-card-hover' : '')}
            aria-label="Grid view"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setView('list')}
            className={cn('px-2.5 py-2 text-xs border-l border-soft', view === 'list' ? 'bg-card-hover' : '')}
            aria-label="List view"
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="text-[12px] text-muted mb-4">
        {filtered.length} agent{filtered.length !== 1 && 's'}
      </div>

      {/* Grid grouped by domain */}
      {Object.entries(grouped).map(([dom, agents]) => (
        <section key={dom} className="mb-10">
          <header className="flex items-baseline gap-3 mb-3">
            <span
              className="inline-block w-1.5 h-5 rounded-full"
              style={{ background: domainColor(dom) }}
            />
            <h2 className="font-display text-lg font-semibold capitalize">
              {dom === 'mis' ? 'MIS' : dom === 'admin' ? 'Learning Admin' : dom}
            </h2>
            <span className="text-[12px] text-muted">{agents.length} agents</span>
          </header>
          <div className={cn(
            view === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3'
              : 'grid grid-cols-1 gap-2',
          )}>
            {agents.map((a) => (
              <AgentCard key={a.id} agent={a} compact={view === 'list'} />
            ))}
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <div className="glass p-10 text-center text-secondary">
          <Filter className="w-6 h-6 mx-auto mb-2 text-muted" />
          No agents match the current filters.
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, hex }: { label: string; value: string; hex: string }) {
  return (
    <div className="text-center md:text-left">
      <div className="text-[10.5px] uppercase tracking-wider text-muted mb-1">{label}</div>
      <div className="font-display text-2xl font-bold" style={{ color: hex }}>{value}</div>
    </div>
  );
}

function Pills({ label, options, value, onChange }: { label: string; options: { id: string; name: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-card border border-soft rounded-lg pl-3 pr-8 py-2 text-[12.5px] focus:outline-none focus:border-[var(--border-card-hover)] cursor-pointer"
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o.id} value={o.id} className="bg-surface text-[var(--text-primary)]">
            {label}: {o.name}
          </option>
        ))}
      </select>
    </div>
  );
}

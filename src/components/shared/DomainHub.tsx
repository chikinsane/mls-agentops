import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PageHeader } from './PageHeader';
import { AGENTS_BY_DOMAIN } from '@/data/agents';
import { AgentCard } from '@/components/agents/AgentCard';
import type { AgentDomain } from '@/types';
import { domainColor } from '@/lib/cn';

interface SubPage {
  to: string;
  label: string;
  description: string;
  metric?: { label: string; value: string };
}

interface Props {
  domain: AgentDomain;
  eyebrow: string;
  title: string;
  subtitle: string;
  subpages: SubPage[];
}

export function DomainHub({ domain, eyebrow, title, subtitle, subpages }: Props) {
  const agents = AGENTS_BY_DOMAIN[domain] ?? [];
  const color = domainColor(domain);

  return (
    <div>
      <PageHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

      {/* Sub-page cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {subpages.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="glass p-5 hover:-translate-y-0.5 transition-all group block"
            style={{ borderLeftColor: color, borderLeftWidth: '2px' }}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-display text-[15px] font-semibold">{s.label}</h3>
              <ChevronRight className="w-4 h-4 text-muted group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)] transition" />
            </div>
            <p className="text-[12.5px] text-secondary leading-relaxed mb-3">{s.description}</p>
            {s.metric && (
              <div className="flex items-baseline gap-2">
                <span className="font-display text-xl font-bold" style={{ color }}>{s.metric.value}</span>
                <span className="text-[11px] text-muted">{s.metric.label}</span>
              </div>
            )}
          </Link>
        ))}
      </div>

      {/* Agents in this domain */}
      <h2 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
        <span className="inline-block w-1.5 h-5 rounded-full" style={{ background: color }} />
        Agents in this domain
        <span className="text-[12px] text-muted font-sans font-normal">{agents.length} agents</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {agents.map((a) => (
          <AgentCard key={a.id} agent={a} />
        ))}
      </div>
    </div>
  );
}

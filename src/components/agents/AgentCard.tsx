import { Link } from 'react-router-dom';
import { Bot, ChevronRight, GitBranch } from 'lucide-react';
import type { Agent } from '@/types';
import { domainColor, relativeTime } from '@/lib/cn';

const modeBadge: Record<Agent['mode'], string> = {
  automation: 'Automate',
  augmentation: 'Augment',
  amplification: 'Amplify',
  analytics: 'Analyse',
};

const levelBadge: Record<Agent['level'], string> = {
  orchestrator: 'Orchestrator',
  specialist: 'Specialist',
  'sub-agent': 'Sub-agent',
};

export function AgentCard({ agent, compact = false }: { agent: Agent; compact?: boolean }) {
  const color = domainColor(agent.domain);
  return (
    <Link
      to={`/library/${agent.id}`}
      className="group glass relative block p-4 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
      style={{ borderTopColor: color, borderTopWidth: '2px' }}
    >
      {/* corner ring */}
      <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-20 blur-2xl"
        style={{ background: color }} />

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ background: `${color}1a`, border: `1px solid ${color}33` }}>
            <Bot className="w-[18px] h-[18px]" style={{ color }} />
            {agent.status === 'running' && (
              <span className="absolute inset-0 rounded-lg animate-pulse-ring border-2"
                style={{ borderColor: color }} />
            )}
          </div>
          <div className="min-w-0">
            <div className="font-display text-[14px] font-semibold leading-tight truncate">
              {agent.name}
            </div>
            <div className="text-[10.5px] text-muted mt-0.5 flex items-center gap-1.5">
              <span className={`dot ${agent.status === 'running' ? 'running' : agent.status === 'waiting_hitl' ? 'waiting' : agent.status === 'error' ? 'error' : 'idle'}`} />
              <span className="capitalize">{agent.status.replace('_', ' ')}</span>
              <span>·</span>
              <span>{relativeTime(agent.lastActive)}</span>
            </div>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-muted group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)] transition" />
      </div>

      {!compact && (
        <p className="text-[12.5px] text-secondary leading-relaxed line-clamp-2 mb-3">
          {agent.description}
        </p>
      )}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="chip" style={{ borderColor: `${color}55`, color }}>
            {modeBadge[agent.mode]}
          </span>
          <span className="chip">
            {levelBadge[agent.level]}
          </span>
          {agent.parentAgentId && (
            <span className="chip text-muted" title="Sub-agent of">
              <GitBranch className="w-2.5 h-2.5" />
            </span>
          )}
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10.5px] text-muted leading-none">{agent.metricLabel}</div>
          <div className="font-mono text-[12.5px] mt-1 font-medium" style={{ color }}>
            {agent.metricValue}
          </div>
        </div>
      </div>
    </Link>
  );
}

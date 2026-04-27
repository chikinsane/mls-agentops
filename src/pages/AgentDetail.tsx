import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bot, ShieldCheck, Sparkles, GitBranch, Activity, Zap } from 'lucide-react';
import { findAgent, AGENTS } from '@/data/agents';
import { domainColor, relativeTime } from '@/lib/cn';
import { PageHeader } from '@/components/shared/PageHeader';
import { AgentCard } from '@/components/agents/AgentCard';

export function AgentDetail() {
  const { agentId } = useParams();
  const navigate = useNavigate();
  const agent = agentId ? findAgent(agentId) : undefined;

  if (!agent) {
    return (
      <div className="text-center py-20">
        <p className="text-secondary">Agent not found.</p>
        <Link to="/library" className="btn mt-4 inline-flex">Back to library</Link>
      </div>
    );
  }

  const color = domainColor(agent.domain);
  const parent = agent.parentAgentId ? findAgent(agent.parentAgentId) : null;
  const children = AGENTS.filter((a) => a.parentAgentId === agent.id);

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn mb-5 !text-[12px]">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Library
      </button>

      <div className="glass p-7 mb-6 relative overflow-hidden">
        <div className="absolute -top-32 -right-20 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: color }} />

        <div className="flex items-start gap-5 relative">
          <div className="relative w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${color}1a`, border: `1px solid ${color}33` }}>
            <Bot className="w-7 h-7" style={{ color }} />
            {agent.status === 'running' && (
              <span className="absolute inset-0 rounded-xl animate-pulse-ring border-2" style={{ borderColor: color }} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="chip uppercase tracking-wide" style={{ color, borderColor: `${color}55` }}>
                {agent.domain === 'mis' ? 'MIS' : agent.domain}
              </span>
              <span className="chip capitalize">{agent.mode}</span>
              <span className="chip capitalize">{agent.level}</span>
            </div>
            <h1 className="font-display text-3xl font-bold leading-tight mb-2">{agent.name}</h1>
            <p className="text-secondary text-[14px] max-w-3xl leading-relaxed">{agent.description}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10.5px] uppercase tracking-wider text-muted mb-1">{agent.metricLabel}</div>
            <div className="font-display text-3xl font-bold" style={{ color }}>{agent.metricValue}</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Tile label="Status" value={
            <span className="inline-flex items-center gap-2 capitalize">
              <span className={`dot ${agent.status === 'running' ? 'running' : agent.status === 'waiting_hitl' ? 'waiting' : 'idle'}`} />
              {agent.status.replace('_', ' ')}
            </span>
          } />
          <Tile label="Tasks today" value={String(agent.tasksToday)} />
          <Tile label="Success rate" value={`${(agent.successRate * 100).toFixed(1)}%`} />
          <Tile label="Confidence threshold" value={agent.confidenceThreshold.toFixed(2)} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Capabilities */}
          <section className="glass p-5">
            <h3 className="font-display text-[15px] font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: '#A78BFA' }} /> Capabilities
            </h3>
            <ul className="space-y-2">
              {agent.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[13px]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Decision rules */}
          <section className="glass p-5">
            <h3 className="font-display text-[15px] font-semibold mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rag-amber" style={{ color: '#F59E0B' }} /> Decision Rules & Escalation Triggers
            </h3>
            <ul className="space-y-2">
              {agent.decisionRules.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-[13px]">
                  <Zap className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#F59E0B' }} />
                  <span className="text-secondary">{r}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-[13px]">
                <Zap className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#F59E0B' }} />
                <span className="text-secondary">Escalates to HITL when confidence &lt; <span className="font-mono">{agent.confidenceThreshold.toFixed(2)}</span>.</span>
              </li>
            </ul>
          </section>

          {/* System prompt preview */}
          <section className="glass p-5">
            <h3 className="font-display text-[15px] font-semibold mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4" style={{ color: '#A78BFA' }} /> System Prompt (preview)
            </h3>
            <pre className="bg-card border border-soft rounded-lg p-4 text-[11.5px] font-mono text-secondary overflow-x-auto whitespace-pre-wrap leading-relaxed">
{`You are the ${agent.name}, a specialist AI agent in the MLS-AgentOps™ platform.
Domain: ${agent.domain}  |  Mode: ${agent.mode}  |  Level: ${agent.level}

ROLE:
${agent.description}

CAPABILITIES:
${agent.capabilities.map((c) => '- ' + c).join('\n')}

DECISION RULES:
${agent.decisionRules.map((c) => '- ' + c).join('\n')}

ALWAYS respond with ONLY valid JSON: { result, confidence, reasoning, requiresHITL, hitlReason, suggestedActions, warnings }

ESCALATION TRIGGERS:
- requiresHITL = true when confidence < ${agent.confidenceThreshold.toFixed(2)}
- requiresHITL = true for compliance, legal, or financial decisions
- requiresHITL = true for decisions exceeding £50,000 in value`}
            </pre>
          </section>
        </div>

        {/* Side: hierarchy + invoke */}
        <div className="space-y-5">
          <section className="glass p-5">
            <h3 className="font-display text-[14px] font-semibold mb-3 flex items-center gap-2">
              <GitBranch className="w-4 h-4" style={{ color: '#A78BFA' }} /> Hierarchy
            </h3>
            {parent && (
              <div className="text-[12px] text-muted mb-2">Reports to</div>
            )}
            {parent && (
              <Link to={`/library/${parent.id}`} className="block glass p-3 mb-3 hover:-translate-y-0.5 transition">
                <div className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4" style={{ color: domainColor(parent.domain) }} />
                  <span className="text-[13px] font-medium">{parent.name}</span>
                </div>
              </Link>
            )}
            {children.length > 0 && (
              <>
                <div className="text-[12px] text-muted mb-2 mt-3">Sub-agents ({children.length})</div>
                <div className="space-y-2">
                  {children.map((c) => (
                    <Link key={c.id} to={`/library/${c.id}`} className="block glass p-3 hover:-translate-y-0.5 transition">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Bot className="w-4 h-4 shrink-0" style={{ color: domainColor(c.domain) }} />
                          <span className="text-[12.5px] font-medium truncate">{c.name}</span>
                        </div>
                        <span className={`dot ${c.status === 'running' ? 'running' : 'idle'}`} />
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
            {!parent && children.length === 0 && (
              <p className="text-[12.5px] text-muted">Standalone agent. No parent or sub-agents.</p>
            )}
          </section>

          <section className="glass p-5">
            <h3 className="font-display text-[14px] font-semibold mb-3">Invoke</h3>
            <p className="text-[12.5px] text-secondary leading-relaxed mb-3">
              In production, this calls <span className="font-mono">/api/agent-execute</span> with the agent's system prompt.
            </p>
            <button className="btn-primary btn w-full justify-center">
              <Sparkles className="w-3.5 h-3.5" /> Run sample task
            </button>
            <div className="mt-3 text-[11px] text-muted">
              Last active {relativeTime(agent.lastActive)}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Tile({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="glass p-3">
      <div className="text-[10.5px] uppercase tracking-wider text-muted mb-1">{label}</div>
      <div className="text-[13px] font-medium">{value}</div>
    </div>
  );
}

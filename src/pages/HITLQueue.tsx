import { useState } from 'react';
import { ShieldAlert, Check, X, Edit3, Clock, ChevronDown, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageHeader } from '@/components/shared/PageHeader';
import { HITL_TASKS } from '@/data/fixtures';
import { domainColor, relativeTime, cn } from '@/lib/cn';
import type { HITLTask, AgentDomain, Priority } from '@/types';

const PRIORITY_COLOR: Record<Priority, string> = {
  critical: '#EF4444',
  high: '#F59E0B',
  medium: '#A78BFA',
  low: '#94A3B8',
};

const DOMAIN_TABS: ('all' | AgentDomain)[] = ['all', 'content', 'vendor', 'admin', 'mis', 'analytics'];

export function HITLQueue() {
  const [domain, setDomain] = useState<'all' | AgentDomain>('all');
  const [resolved, setResolved] = useState<{ id: string; action: 'approve' | 'reject' | 'edit' }[]>([]);
  const [tasks, setTasks] = useState<HITLTask[]>(HITL_TASKS);

  const filtered = domain === 'all' ? tasks : tasks.filter((t) => t.domain === domain);

  const counts = {
    critical: tasks.filter((t) => t.priority === 'critical').length,
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  };

  const resolve = (id: string, action: 'approve' | 'reject' | 'edit') => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setResolved((prev) => [{ id, action }, ...prev]);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Human-in-the-loop"
        title="HITL Escalation Queue"
        subtitle="Tasks below confidence threshold or flagged for human judgement. Approve, reject, or edit; decisions are logged to the audit trail and feed back to agent confidence."
      />

      {/* Priority stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {(['critical', 'high', 'medium', 'low'] as Priority[]).map((p) => (
          <div key={p} className="glass p-4 border-l-2" style={{ borderLeftColor: PRIORITY_COLOR[p] }}>
            <div className="text-[11px] uppercase tracking-wider text-muted mb-1.5">{p}</div>
            <div className="font-display text-2xl font-bold" style={{ color: PRIORITY_COLOR[p] }}>
              {counts[p]}
            </div>
          </div>
        ))}
      </div>

      {/* Domain tabs */}
      <div className="glass p-1 mb-6 inline-flex flex-wrap gap-1">
        {DOMAIN_TABS.map((d) => (
          <button
            key={d}
            onClick={() => setDomain(d)}
            className={cn(
              'px-3 py-1.5 rounded-md text-[12px] font-medium capitalize transition',
              domain === d ? 'bg-card-hover text-[var(--text-primary)]' : 'text-secondary hover:text-[var(--text-primary)]',
            )}
          >
            {d === 'all' ? 'All' : d === 'mis' ? 'MIS' : d}
            {d !== 'all' && (
              <span className="ml-1.5 text-muted text-[11px]">
                {tasks.filter((t) => t.domain === d).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Queue */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, height: 0, marginTop: 0, transition: { duration: 0.25 } }}
              transition={{ duration: 0.2 }}
            >
              <HITLCard task={t} onResolve={resolve} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="glass p-12 text-center">
            <Check className="w-8 h-8 mx-auto mb-3" style={{ color: '#10B981' }} />
            <div className="font-display text-lg mb-1">Queue clear</div>
            <p className="text-secondary text-[13px]">All HITL tasks for this filter have been resolved.</p>
          </div>
        )}
      </div>

      {/* Resolved log */}
      {resolved.length > 0 && (
        <section className="mt-10">
          <h3 className="font-display text-[15px] font-semibold mb-3">Resolved this session</h3>
          <div className="glass p-4 space-y-1">
            {resolved.map((r) => (
              <div key={r.id} className="text-[12.5px] flex items-center gap-2">
                <span className={cn('chip text-[10px]')} style={{
                  color: r.action === 'approve' ? '#10B981' : r.action === 'reject' ? '#EF4444' : '#A78BFA',
                  borderColor: r.action === 'approve' ? 'rgba(16,185,129,0.4)' : r.action === 'reject' ? 'rgba(239,68,68,0.4)' : 'rgba(167,139,250,0.4)'
                }}>
                  {r.action === 'approve' ? 'Approved' : r.action === 'reject' ? 'Rejected' : 'Edited & approved'}
                </span>
                <span className="font-mono text-muted">{r.id}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function HITLCard({ task, onResolve }: { task: HITLTask; onResolve: (id: string, a: 'approve' | 'reject' | 'edit') => void }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [edited, setEdited] = useState(task.aiRecommendation);
  const color = domainColor(task.domain);

  const conf = task.confidence;
  const confColor = conf < 0.5 ? '#EF4444' : conf < 0.75 ? '#F59E0B' : '#10B981';

  return (
    <div className="glass p-4 hover:border-[var(--border-card-hover)] transition">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ background: `${color}1a`, border: `1px solid ${color}33` }}>
            <ShieldAlert className="w-[17px] h-[17px]" style={{ color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-[12.5px] font-semibold">{task.agentName}</span>
              <span className="chip text-[10px] uppercase" style={{
                color: PRIORITY_COLOR[task.priority],
                borderColor: PRIORITY_COLOR[task.priority] + '55',
              }}>
                {task.priority}
              </span>
              <span className="chip text-[10px] capitalize" style={{ color, borderColor: color + '55' }}>
                {task.domain === 'mis' ? 'MIS' : task.domain}
              </span>
            </div>
            <div className="text-[13.5px] font-medium mb-2">{task.taskType}</div>
            {!editing ? (
              <p className="text-[12.5px] text-secondary leading-relaxed">{task.aiRecommendation}</p>
            ) : (
              <textarea
                value={edited}
                onChange={(e) => setEdited(e.target.value)}
                rows={4}
                className="w-full bg-card border border-soft rounded-lg p-3 text-[12.5px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-card-hover)]"
              />
            )}
            <div className="flex items-center gap-2 text-[11px] text-muted mt-2.5">
              <Clock className="w-3 h-3" />
              <span>{relativeTime(task.createdAt)}</span>
              <span>·</span>
              <button onClick={() => setExpanded((v) => !v)} className="hover:text-[var(--text-primary)] flex items-center gap-1">
                Context
                <ChevronDown className={cn('w-3 h-3 transition-transform', expanded && 'rotate-180')} />
              </button>
            </div>
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 p-3 bg-card border border-soft rounded-lg text-[12px] text-secondary leading-relaxed flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#A78BFA' }} />
                    {task.context}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right side: confidence + actions */}
        <div className="w-full md:w-[220px] shrink-0">
          <div className="text-[10.5px] uppercase tracking-wider text-muted mb-1">Confidence</div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="flex-1 h-2 rounded-full bg-card overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${conf * 100}%`, background: confColor }} />
            </div>
            <span className="font-mono text-[12px] font-medium" style={{ color: confColor }}>
              {(conf * 100).toFixed(0)}%
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mt-3">
            <button onClick={() => onResolve(task.id, 'approve')} className="btn !px-0 justify-center !py-1.5 hover:!border-rag-green" style={{ borderColor: 'rgba(16,185,129,0.4)', color: '#10B981' }}>
              <Check className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onResolve(task.id, 'reject')} className="btn !px-0 justify-center !py-1.5" style={{ borderColor: 'rgba(239,68,68,0.4)', color: '#EF4444' }}>
              <X className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => editing ? onResolve(task.id, 'edit') : setEditing(true)} className="btn !px-0 justify-center !py-1.5" style={{ borderColor: 'rgba(167,139,250,0.4)', color: '#A78BFA' }}>
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mt-1 text-[10px] text-center text-muted">
            <span>Approve</span><span>Reject</span><span>{editing ? 'Save' : 'Edit'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

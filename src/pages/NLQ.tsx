import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Send, Bot, User } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';

interface Msg { role: 'user' | 'assistant'; content: string; streaming?: boolean }

const SUGGESTED = [
  'How are we tracking on NPS this quarter?',
  'Which vendors are at risk this month?',
  'Summarise compliance progress by department.',
  'How many agents are currently in HITL?',
  'What\'s our content backlog by domain?',
  'Generate a weekly summary for ExCo.',
];

const DEMO_RESPONSES: Record<string, string> = {
  default: `Based on the current MLS-AgentOps state:

- **Active learners**: 12,840 (+4.8% week-over-week)
- **Open HITL**: 14 tasks, 1 critical (APAC content rights cap)
- **Agent health**: 97.4% across 67 agents
- **Compliance**: 88.4% — 2 departments below the 90% target (Marketing 71%, Sales 78%)

The most urgent attention item is **HITL-008**: Harvard Manage Mentor "Negotiating" module is at 96% of annual usage cap with renewal 47 days out. Auto-pause is configured at 100%, so a sourcing decision is needed in the next 10 days.

Would you like me to draft an outreach to Procurement for renewal terms, or pull the engagement data on alternative content?`,
  nps: `**NPS this quarter sits at +58**, up from +49 at the start of Q2. That places us **+19 points above the cross-industry benchmark** (+39).

Driver themes from the open-text analysis:
- ✅ "facilitator quality" (+7 mentions WoW)
- ✅ "real-world relevance" (+5 mentions WoW)
- ⚠️ "session pacing in cohort 14/15" — concentrated detractor theme

Detractor outreach list has 22 names; the NPS Analytics Agent has drafted personalised follow-ups for review.`,
  vendors: `Three vendors are flagged at risk:

1. **Northstar Compliance** (renewal expiring 31 May) — health score 73, SLA 88%. Renewal Recommendation Agent suggests **renegotiate**.
2. **Forum Insight** — health 65, SLA 81%, NPS +38. Two consecutive missed deliverables. Consider **replace**.
3. **Skylark Learning** — invoice INV-44219 over PO by £14.2k; HITL-001 awaiting approval.

YTD spend across the vendor base: **£4.2M**. Top spend category: Technical (£510k, CodePath Labs).`,
};

const choose = (q: string): string => {
  const t = q.toLowerCase();
  if (t.includes('nps')) return DEMO_RESPONSES.nps;
  if (t.includes('vendor')) return DEMO_RESPONSES.vendors;
  return DEMO_RESPONSES.default;
};

export function NLQ() {
  const [params] = useSearchParams();
  const initial = params.get('q');
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: 'user', content: text };
    const aiMsg: Msg = { role: 'assistant', content: '', streaming: true };
    setMsgs((m) => [...m, userMsg, aiMsg]);
    setInput('');

    const full = choose(text);
    let i = 0;
    const tick = () => {
      i += 4 + Math.floor(Math.random() * 6);
      setMsgs((curr) => {
        const next = [...curr];
        const last = next[next.length - 1];
        if (last && last.role === 'assistant') {
          last.content = full.slice(0, i);
          if (i >= full.length) last.streaming = false;
        }
        return next;
      });
      if (i < full.length) setTimeout(tick, 18);
    };
    setTimeout(tick, 220);
  };

  useEffect(() => {
    if (initial) send(initial);
    // eslint-disable-next-line
  }, [initial]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-9rem)] flex flex-col">
      <PageHeader
        eyebrow="Natural language interface"
        title="Ask Orbit"
        subtitle="A conversational front door to the MLS-AgentOps swarm. Streamed answers grounded in live KPIs, agent status, and domain summaries."
      />

      <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-thin pr-2 pb-4">
        {msgs.length === 0 ? (
          <div className="text-center py-10">
            <div className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4" style={{ background: 'var(--orbit-grad)' }}>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">What would you like to know?</h3>
            <p className="text-secondary text-[13.5px] mb-6">Try one of these to get started.</p>
            <div className="grid sm:grid-cols-2 gap-2 text-left">
              {SUGGESTED.map((s) => (
                <button key={s} onClick={() => send(s)} className="glass p-3 hover:-translate-y-0.5 transition text-[12.5px] text-secondary hover:text-[var(--text-primary)]">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
                {m.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--orbit-grad)' }}>
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] glass p-3.5 ${m.role === 'user' ? 'bg-card-hover' : ''}`}>
                  <div className="text-[13px] leading-relaxed whitespace-pre-wrap">
                    {renderMarkdown(m.content)}
                    {m.streaming && <span className="inline-block w-1.5 h-3.5 bg-[var(--text-primary)] ml-0.5 animate-pulse" />}
                  </div>
                </div>
                {m.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-card border border-soft flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-secondary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={submit} className="glass p-2 flex items-center gap-2">
        <Sparkles className="w-4 h-4 ml-2" style={{ color: '#A78BFA' }} />
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything…"
          className="flex-1 bg-transparent border-0 px-1 py-2 text-[13.5px] focus:outline-none placeholder:text-muted"
        />
        <button type="submit" disabled={!input.trim()} className="btn-primary btn !py-2">
          <Send className="w-3.5 h-3.5" /> Send
        </button>
      </form>
    </div>
  );
}

const renderMarkdown = (s: string): React.ReactNode[] => {
  const parts: React.ReactNode[] = [];
  const lines = s.split('\n');
  lines.forEach((line, idx) => {
    if (line.startsWith('- ')) {
      parts.push(<div key={idx} className="flex gap-2"><span>•</span><span>{inline(line.slice(2))}</span></div>);
    } else if (line.match(/^\d+\.\s/)) {
      parts.push(<div key={idx} className="flex gap-2"><span className="font-mono text-muted shrink-0">{line.match(/^\d+/)?.[0]}.</span><span>{inline(line.replace(/^\d+\.\s/, ''))}</span></div>);
    } else {
      parts.push(<div key={idx}>{inline(line)}</div>);
    }
  });
  return parts;
};

const inline = (s: string): React.ReactNode => {
  const segs = s.split(/(\*\*[^*]+\*\*)/g);
  return segs.map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return <strong key={i} className="font-semibold">{seg.slice(2, -2)}</strong>;
    }
    return <span key={i}>{seg}</span>;
  });
};

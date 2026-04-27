import { useState } from 'react';
import { Sparkles, Download, Copy } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';

const SAMPLE_OUTPUT = `# Difficult Conversations: Performance Edition

## Learning objectives
By the end of this 30-minute scenario, mid-managers will be able to:
1. Open a performance conversation with calibration, not surprise
2. Frame feedback against documented evidence and observable behaviour
3. Co-create a 30-day commitment plan with clear measurement
4. Recognise when to escalate to People & Culture

## Scenario setup
You manage **Priya**, a senior analyst whose deliverables have been late three sprints in a row. The team is feeling the impact. You have her last quarterly review (rating: meets), her last 6 weeks of sprint reports, and a wellbeing flag from her recent pulse survey.

## Branch 1 — Open the conversation
Choose your opener:

- **A.** "We need to talk about your performance." → Triggers defensive posture. Reflection: surprise + judgement framing.
- **B.** "I'd like to walk through the last three sprints together — I'd value your read first." → Opens dialogue. Reflection: invitation framing aligns with calibration principle.
- **C.** "I'm going to be direct: this isn't working." → High-risk; depends on prior trust.

## Expert reflection (after each branch)
[Streaming generation continues…]`;

export function ContentGenerate() {
  const [type, setType] = useState('scenario');
  const [topic, setTopic] = useState('Difficult Performance Conversations');
  const [audience, setAudience] = useState('Mid-managers');
  const [tone, setTone] = useState('Direct, coaching');
  const [output, setOutput] = useState('');
  const [streaming, setStreaming] = useState(false);

  const generate = () => {
    setOutput('');
    setStreaming(true);
    let i = 0;
    const tick = () => {
      i += 6 + Math.floor(Math.random() * 8);
      setOutput(SAMPLE_OUTPUT.slice(0, i));
      if (i < SAMPLE_OUTPUT.length) setTimeout(tick, 18);
      else setStreaming(false);
    };
    setTimeout(tick, 220);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Content · Generative Studio"
        title="Generative Content Studio"
        subtitle="Stream first-draft outlines, scenarios, quizzes, and microlearning. Output is governed by the Generative Content Agent's HITL rules."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="space-y-4">
          <div className="glass p-5">
            <h3 className="font-display text-[14px] font-semibold mb-4">Brief</h3>
            <Field label="Type">
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-card border border-soft rounded-lg px-3 py-2 text-[13px]">
                <option value="outline">Outline</option>
                <option value="objectives">Learning Objectives</option>
                <option value="scenario">Scenario</option>
                <option value="quiz">Quiz Bank</option>
                <option value="microlearning">Microlearning</option>
              </select>
            </Field>
            <Field label="Topic">
              <input value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full bg-card border border-soft rounded-lg px-3 py-2 text-[13px]" />
            </Field>
            <Field label="Audience">
              <input value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full bg-card border border-soft rounded-lg px-3 py-2 text-[13px]" />
            </Field>
            <Field label="Tone">
              <input value={tone} onChange={(e) => setTone(e.target.value)} className="w-full bg-card border border-soft rounded-lg px-3 py-2 text-[13px]" />
            </Field>
            <button onClick={generate} disabled={streaming} className="btn-primary btn w-full justify-center mt-2">
              <Sparkles className="w-3.5 h-3.5" /> {streaming ? 'Generating…' : 'Generate draft'}
            </button>
          </div>
          <div className="glass p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted mb-2">Active agent</div>
            <div className="flex items-center gap-2">
              <span className="dot running" />
              <span className="text-[12.5px] font-medium">Generative Content Agent</span>
            </div>
            <p className="text-[11.5px] text-muted mt-2 leading-relaxed">
              HITL on first draft for any audience &gt; 500 learners. Refuses politically sensitive content.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 glass p-5 min-h-[400px] relative">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-[14px] font-semibold">Draft preview</h3>
            <div className="flex items-center gap-1.5">
              <button className="btn !text-[11px]" disabled={!output}><Copy className="w-3 h-3" /> Copy</button>
              <button className="btn !text-[11px]" disabled={!output}><Download className="w-3 h-3" /> .docx</button>
            </div>
          </div>
          {!output && !streaming ? (
            <div className="text-center text-secondary py-16">
              <Sparkles className="w-8 h-8 mx-auto mb-2" style={{ color: '#A78BFA' }} />
              <p className="text-[13px]">Fill the brief and hit Generate. Output streams here.</p>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap text-[13px] leading-relaxed text-[var(--text-primary)] font-sans">
              {output}
              {streaming && <span className="inline-block w-1.5 h-3.5 bg-[var(--text-primary)] ml-0.5 animate-pulse" />}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block mb-3">
      <span className="block text-[11px] uppercase tracking-wider text-muted mb-1.5">{label}</span>
      {children}
    </label>
  );
}

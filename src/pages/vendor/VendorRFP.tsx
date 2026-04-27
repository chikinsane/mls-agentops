import { useState } from 'react';
import { ChevronRight, Sparkles, Check } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';

const STEPS = ['Requirements', 'AI Generation', 'Distribution', 'Evaluation'];

export function VendorRFP() {
  const [step, setStep] = useState(0);

  return (
    <div>
      <PageHeader
        eyebrow="Vendor · RFP Workbench"
        title="RFP Workbench"
        subtitle="A four-step wizard. The RFP Drafting Agent generates the document; the Bid Scoring Agent ranks responses; humans always own the award."
      />

      <div className="glass p-3 mb-5 flex items-center">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <button
              onClick={() => setStep(i)}
              className={`flex items-center gap-2 text-[12px] font-medium px-3 py-2 rounded-md transition ${i === step ? 'bg-card-hover' : 'text-secondary hover:text-[var(--text-primary)]'}`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${i < step ? 'bg-rag-green/20' : i === step ? 'text-white' : 'bg-card text-muted'}`}
                style={{ background: i < step ? 'rgba(16,185,129,0.2)' : i === step ? 'var(--orbit-grad)' : undefined }}>
                {i < step ? <Check className="w-3 h-3" /> : i + 1}
              </span>
              {s}
            </button>
            {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-muted shrink-0" />}
          </div>
        ))}
      </div>

      <div className="glass p-6 min-h-[420px]">
        {step === 0 && (
          <div className="max-w-2xl">
            <h3 className="font-display text-lg font-semibold mb-1">Requirements brief</h3>
            <p className="text-[13px] text-secondary mb-5">The RFP Drafting Agent will turn this into a full RFP package.</p>
            <Field label="Programme name"><input defaultValue="Manager Excellence · Wave 6" className="input" /></Field>
            <Field label="Scope"><textarea defaultValue="A 12-week blended programme for 240 mid-managers across EMEA. 4 cohorts, in-person + virtual mix. Coaching wrap-around for high-potential segment (40 learners)." rows={4} className="input" /></Field>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Budget cap"><input defaultValue="£420,000" className="input" /></Field>
              <Field label="Timeline"><input defaultValue="Sep 2026 – Dec 2026" className="input" /></Field>
            </div>
            <button onClick={() => setStep(1)} className="btn-primary btn mt-2"><Sparkles className="w-3.5 h-3.5" /> Generate RFP draft</button>
          </div>
        )}
        {step === 1 && (
          <div>
            <h3 className="font-display text-lg font-semibold mb-1">AI-generated RFP draft</h3>
            <p className="text-[13px] text-secondary mb-4">Streaming from the RFP Drafting Agent. Review and edit before distribution.</p>
            <pre className="bg-card border border-soft rounded-lg p-4 text-[12.5px] font-sans whitespace-pre-wrap leading-relaxed">
{`# Request for Proposal · Manager Excellence Wave 6

## 1. Background
EY Orbit MLS is sourcing a delivery partner for a 12-week blended programme reaching 240 mid-managers across EMEA, beginning September 2026. Four cohorts will run in parallel, with a coaching wrap-around for 40 high-potential learners.

## 2. Scope of Work
- 12-week curriculum, 4 cohorts × 60 learners
- 60% virtual, 40% in-person (London, Madrid, Frankfurt)
- 1:1 coaching for 40 high-potentials (8 sessions each)
- Localised materials in EN, ES, DE
- LMS integration (Cornerstone)

## 3. Evaluation Criteria
| Criterion | Weight |
|---|---|
| Faculty quality and references | 25% |
| Programme design and pedagogy | 20% |
| Logistics and delivery model | 15% |
| Commercial proposal | 25% |
| ESG / DE&I posture | 15% |

…`}
            </pre>
            <button onClick={() => setStep(2)} className="btn-primary btn mt-4">Approve and distribute</button>
          </div>
        )}
        {step === 2 && (
          <div>
            <h3 className="font-display text-lg font-semibold mb-1">Distribute</h3>
            <p className="text-[13px] text-secondary mb-4">Select vendors. Submission deadline: 22 May 2026.</p>
            <div className="space-y-2">
              {['Skylark Learning', 'Lumen Talent', 'Aurora Coaching', 'Helix Simulations', 'Catalyst Diversity'].map((v) => (
                <label key={v} className="glass p-3 flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="accent-violet-500" />
                  <span className="font-medium text-[13px]">{v}</span>
                </label>
              ))}
            </div>
            <button onClick={() => setStep(3)} className="btn-primary btn mt-4">Send to 5 vendors</button>
          </div>
        )}
        {step === 3 && (
          <div>
            <h3 className="font-display text-lg font-semibold mb-3">Evaluation matrix</h3>
            <table className="w-full text-[12.5px]">
              <thead className="border-b border-soft text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="text-left px-3 py-2">Criterion</th>
                  <th className="text-left px-3 py-2">Skylark</th>
                  <th className="text-left px-3 py-2">Lumen</th>
                  <th className="text-left px-3 py-2">Aurora</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Faculty', 88, 82, 91],
                  ['Pedagogy', 84, 90, 87],
                  ['Logistics', 79, 86, 82],
                  ['Commercial', 86, 78, 84],
                  ['ESG / DE&I', 81, 86, 92],
                ].map(([c, a, b, d]) => (
                  <tr key={c as string} className="border-b border-soft/50">
                    <td className="px-3 py-2 font-medium">{c}</td>
                    {[a, b, d].map((v, i) => {
                      const max = Math.max(a as number, b as number, d as number);
                      return <td key={i} className="px-3 py-2 font-mono" style={{ color: v === max ? '#10B981' : 'var(--text-secondary)' }}>{v}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 glass p-3 text-[12.5px]">
              <strong>AI recommendation:</strong> <span className="text-secondary">Aurora Coaching scores highest on ESG and faculty; Lumen Talent strongest on pedagogy. Recommend split award (Aurora: cohorts 1-2; Lumen: cohorts 3-4) — pending HITL.</span>
            </div>
          </div>
        )}
      </div>
      <style>{`.input { width: 100%; background: var(--bg-card); border: 1px solid var(--border-card); border-radius: 8px; padding: 8px 12px; font-size: 13px; color: var(--text-primary); margin-bottom: 12px; } .input:focus { outline: none; border-color: var(--border-card-hover); }`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block mb-3"><span className="block text-[11px] uppercase tracking-wider text-muted mb-1.5">{label}</span>{children}</label>;
}

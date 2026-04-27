import { PageHeader } from '@/components/shared/PageHeader';
import { ANOMALIES } from '@/data/fixtures';
import { AlertTriangle, Eye, Check } from 'lucide-react';
import { useState } from 'react';

const SEV_COLOR = { critical: '#EF4444', high: '#F59E0B', medium: '#A78BFA', low: '#94A3B8' };

export function MISAnomalies() {
  const [list, setList] = useState(ANOMALIES);

  return (
    <div>
      <PageHeader
        eyebrow="MIS · Anomalies"
        title="Anomaly Detection Feed"
        subtitle="The Anomaly Detection Agent surfaces deviations with statistical, seasonal, and ML models — each with an NL-explained driver and suggested action."
      />
      <div className="space-y-3">
        {list.map((a) => (
          <div key={a.id} className={`glass p-5 ${a.acknowledged ? 'opacity-50' : ''}`}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: SEV_COLOR[a.severity] + '1a', border: `1px solid ${SEV_COLOR[a.severity]}33` }}>
                <AlertTriangle className="w-4 h-4" style={{ color: SEV_COLOR[a.severity] }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-display text-[14px] font-semibold">{a.metric}</span>
                  <span className="chip text-[10px] uppercase" style={{ color: SEV_COLOR[a.severity], borderColor: SEV_COLOR[a.severity] + '55' }}>{a.severity}</span>
                  <span className="font-mono text-[11px] text-muted">{a.delta}</span>
                </div>
                <p className="text-[13px] text-secondary leading-relaxed mb-2">{a.explanation}</p>
                <div className="text-[12px]" style={{ color: '#A78BFA' }}>
                  <strong>Suggested:</strong> <span className="text-secondary">{a.suggestedAction}</span>
                </div>
                <div className="text-[11px] text-muted mt-2">{a.detectedAt}</div>
              </div>
              {!a.acknowledged && (
                <div className="flex flex-col gap-1.5">
                  <button onClick={() => setList((l) => l.map((x) => x.id === a.id ? { ...x, acknowledged: true } : x))} className="btn !text-[11px]"><Check className="w-3 h-3" /> Acknowledge</button>
                  <button className="btn !text-[11px]"><Eye className="w-3 h-3" /> Investigate</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

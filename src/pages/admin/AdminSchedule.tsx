import { CalendarDays, MapPin, Users, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { EVENTS } from '@/data/fixtures';

const SUGGESTIONS = [
  { id: 's1', date: 'Tue 06 May · 09:30 BST', score: 0.92, reason: 'Aligns with 92% of cohort availability; trainer Wei Zhang free; venue Hong Kong Hub at 75% capacity.' },
  { id: 's2', date: 'Wed 14 May · 10:00 BST', score: 0.86, reason: 'Cohort overlap 88%; ideal trainer; venue Mumbai Hub.' },
  { id: 's3', date: 'Mon 19 May · 13:00 BST', score: 0.81, reason: 'Lower cohort overlap (78%) but no trainer-venue conflicts.' },
];

export function AdminSchedule() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin · Scheduling"
        title="Scheduling Command Centre"
        subtitle="The Scheduling Agent proposes optimal slots across cohort availability, trainer roster, and venue / virtual capacity."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 glass p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">Confirmed events · this week</h3>
            <button className="btn-primary btn"><CalendarDays className="w-3.5 h-3.5" /> New event</button>
          </div>
          <div className="space-y-2">
            {EVENTS.slice(0, 5).map((e) => (
              <div key={e.id} className="glass p-3 flex items-center gap-3">
                <div className="text-center w-14 shrink-0">
                  <div className="font-display text-lg font-bold">{new Date(e.startsAt).getDate()}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted">{new Date(e.startsAt).toLocaleString('en', { month: 'short' })}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-[13px] truncate">{e.title}</div>
                  <div className="text-[11px] text-muted flex items-center gap-3 mt-0.5">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{e.venue}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{e.enrolment.current}/{e.enrolment.capacity}</span>
                  </div>
                </div>
                <span className="chip text-[10px] capitalize" style={{ color: e.stage === 'confirmed' ? '#10B981' : '#A78BFA', borderColor: e.stage === 'confirmed' ? 'rgba(16,185,129,0.4)' : 'rgba(167,139,250,0.4)' }}>
                  {e.stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[14px]">AI slot suggestions</h3>
            <Sparkles className="w-4 h-4" style={{ color: '#A78BFA' }} />
          </div>
          <p className="text-[11.5px] text-muted mb-3">Negotiating Across Cultures · APAC · Wave 7</p>
          <div className="space-y-2">
            {SUGGESTIONS.map((s) => (
              <div key={s.id} className="glass p-3 hover:-translate-y-0.5 transition cursor-pointer">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-medium text-[12.5px]">{s.date}</span>
                  <span className="font-mono text-[11px]" style={{ color: '#10B981' }}>{(s.score * 100).toFixed(0)}%</span>
                </div>
                <p className="text-[11px] text-muted leading-relaxed">{s.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { Award, Star } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';

const TRAINERS = [
  { id: 't1', name: 'Wei Zhang', specialty: 'Negotiation · APAC', nps: 67, deliveries: 28, rating: 4.8, credential: 'active' },
  { id: 't2', name: 'Iliana Marković', specialty: 'AI Compliance', nps: 71, deliveries: 14, rating: 4.9, credential: 'active' },
  { id: 't3', name: 'Joseph Okafor', specialty: 'Difficult Conversations', nps: 62, deliveries: 41, rating: 4.7, credential: 'active' },
  { id: 't4', name: 'Priya Mehta', specialty: 'Generative AI', nps: 74, deliveries: 22, rating: 4.9, credential: 'expiring' },
  { id: 't5', name: 'Marcus Bernier', specialty: 'Sustainability', nps: 58, deliveries: 18, rating: 4.6, credential: 'active' },
  { id: 't6', name: 'Rachel Adeyemi', specialty: 'Inclusive Hiring', nps: 69, deliveries: 24, rating: 4.8, credential: 'active' },
];

export function VendorTrainers() {
  return (
    <div>
      <PageHeader
        eyebrow="Vendor · Trainers"
        title="Trainer Scorecards"
        subtitle="Aggregated NPS, delivery count, credential status. Click for full profile."
      />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {TRAINERS.map((t) => (
          <div key={t.id} className="glass p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-11 h-11 rounded-full" style={{ background: 'var(--orbit-grad)' }} />
              <div className="flex-1">
                <div className="font-display text-[14.5px] font-semibold">{t.name}</div>
                <div className="text-[11.5px] text-muted">{t.specialty}</div>
              </div>
              {t.credential === 'expiring' && (
                <span className="chip text-[10px]" style={{ color: '#F59E0B', borderColor: 'rgba(245,158,11,0.4)' }}>
                  <Award className="w-2.5 h-2.5" /> Expiring
                </span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div><div className="text-[10.5px] text-muted">NPS</div><div className="font-mono text-[14px] mt-0.5" style={{ color: '#10B981' }}>+{t.nps}</div></div>
              <div><div className="text-[10.5px] text-muted">Sessions</div><div className="font-mono text-[14px] mt-0.5">{t.deliveries}</div></div>
              <div><div className="text-[10.5px] text-muted">Rating</div><div className="font-mono text-[14px] mt-0.5 flex items-center justify-center gap-1"><Star className="w-3 h-3" style={{ color: '#F59E0B', fill: '#F59E0B' }} />{t.rating}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

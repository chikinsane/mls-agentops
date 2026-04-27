import { useState } from 'react';
import { Check, X, Pause, FileVideo, FileText, Mic, GraduationCap, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageHeader } from '@/components/shared/PageHeader';
import { CONTENT_QUEUE } from '@/data/fixtures';
import type { ContentItem } from '@/types';

const formatIcon = {
  video: FileVideo, article: FileText, podcast: Mic, course: GraduationCap, microlearning: Sparkles,
};

const cqiColor = (n: number) => n >= 90 ? '#10B981' : n >= 75 ? '#F59E0B' : '#EF4444';

export function ContentQueue() {
  const [items, setItems] = useState(CONTENT_QUEUE);

  const act = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <div>
      <PageHeader
        eyebrow="Content · Curation"
        title="Curation Queue"
        subtitle="Sourced and pre-screened content awaiting human approval. Each item carries its CQI score, audience-fit prediction, and AI-generated metadata."
        actions={
          <>
            <button className="btn">Bulk approve ≥ 90</button>
            <button className="btn-primary btn"><Sparkles className="w-3.5 h-3.5" /> Run new sweep</button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {items.map((c) => <Card key={c.id} item={c} onAct={() => act(c.id)} />)}
        </AnimatePresence>
      </div>

      {items.length === 0 && (
        <div className="glass p-12 text-center text-secondary">All items processed.</div>
      )}
    </div>
  );
}

function Card({ item, onAct }: { item: ContentItem; onAct: () => void }) {
  const Icon = formatIcon[item.format];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="glass p-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${cqiColor(item.cqi)}1a`, border: `1px solid ${cqiColor(item.cqi)}33` }}>
          <Icon className="w-5 h-5" style={{ color: cqiColor(item.cqi) }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded" style={{ background: `${cqiColor(item.cqi)}22`, color: cqiColor(item.cqi) }}>
              CQI {item.cqi}
            </span>
            <span className="text-[10.5px] text-muted">{item.duration}</span>
            <span className="text-[10.5px] text-muted">·</span>
            <span className="text-[10.5px] text-muted capitalize">{item.format}</span>
          </div>
          <div className="font-display text-[14px] font-semibold leading-tight mb-1 line-clamp-2">{item.title}</div>
          <div className="text-[11.5px] text-muted mb-3">{item.source}</div>
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tags.map((t) => <span key={t} className="chip text-[10px]">{t}</span>)}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="text-[11px] text-muted">
              Audience fit · <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{item.audienceFit}%</span>
            </div>
            <div className="flex gap-1.5">
              <button onClick={onAct} className="btn !px-2 !py-1.5" style={{ borderColor: 'rgba(16,185,129,0.4)', color: '#10B981' }}>
                <Check className="w-3.5 h-3.5" />
              </button>
              <button onClick={onAct} className="btn !px-2 !py-1.5" style={{ borderColor: 'rgba(245,158,11,0.4)', color: '#F59E0B' }}>
                <Pause className="w-3.5 h-3.5" />
              </button>
              <button onClick={onAct} className="btn !px-2 !py-1.5" style={{ borderColor: 'rgba(239,68,68,0.4)', color: '#EF4444' }}>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { PageHeader } from '@/components/shared/PageHeader';
import { EVENTS } from '@/data/fixtures';
import { domainColor } from '@/lib/cn';
import type { LearningEvent } from '@/types';

const STAGES: LearningEvent['stage'][] = ['planned', 'confirmed', 'in-progress', 'completed', 'cancelled'];
const STAGE_LABEL = { planned: 'Planned', confirmed: 'Confirmed', 'in-progress': 'In Progress', completed: 'Completed', cancelled: 'Cancelled' };
const STAGE_COLOR = { planned: '#A78BFA', confirmed: '#0EA5E9', 'in-progress': '#10B981', completed: '#94A3B8', cancelled: '#EF4444' };

export function AdminEvents() {
  return (
    <div>
      <PageHeader
        eyebrow="Admin · Events"
        title="Event Management Board"
        subtitle="Five-stage Kanban across the event lifecycle. Drag to transition; the Event Operations Agent picks up downstream tasks."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {STAGES.map((s) => {
          const items = EVENTS.filter((e) => e.stage === s);
          return (
            <div key={s} className="glass p-3 min-h-[400px]">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 rounded-full" style={{ background: STAGE_COLOR[s] }} />
                  <span className="font-medium text-[12.5px]">{STAGE_LABEL[s]}</span>
                </div>
                <span className="text-[11px] text-muted">{items.length}</span>
              </div>
              <div className="space-y-2">
                {items.map((e) => (
                  <div key={e.id} className="glass p-3">
                    <div className="text-[12.5px] font-medium leading-tight mb-1.5 line-clamp-2">{e.title}</div>
                    <div className="text-[10.5px] text-muted">{new Date(e.startsAt).toLocaleDateString('en', { day: 'numeric', month: 'short' })} · {e.duration}</div>
                    <div className="text-[11px] text-secondary mt-1.5 truncate">{e.trainer}</div>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-soft text-[10.5px] text-muted">
                      <span>{e.modality}</span>
                      <span className="font-mono">{e.enrolment.current}/{e.enrolment.capacity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

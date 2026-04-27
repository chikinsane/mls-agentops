import { DomainHub } from '@/components/shared/DomainHub';

export function AdminHub() {
  return (
    <DomainHub
      domain="admin"
      eyebrow="Learning Administration"
      title="Learning Admin"
      subtitle="The biggest agent cluster — 15 agents covering scheduling, events, trainers, NPS, compliance, communications, helpdesk, and credentials."
      subpages={[
        { to: '/admin/schedule', label: 'Scheduling', description: 'AI-suggested optimal slots; conflict detection across cohorts and time zones.', metric: { label: 'placed / wk', value: '38' } },
        { to: '/admin/events', label: 'Events', description: 'Kanban board across planned → completed; drag to transition stages.', metric: { label: 'in-flight', value: '24' } },
        { to: '/admin/trainers', label: 'Trainers', description: 'Trainer roster, briefings, credential alerts.', metric: { label: 'active', value: '87' } },
        { to: '/admin/nps', label: 'NPS Intelligence', description: 'NPS gauge, theme cluster, detractor outreach.', metric: { label: 'NPS', value: '+58' } },
        { to: '/admin/compliance', label: 'Compliance', description: 'Heatmap by department × programme; auto-escalation workflow.', metric: { label: 'compliant', value: '88.4%' } },
      ]}
    />
  );
}

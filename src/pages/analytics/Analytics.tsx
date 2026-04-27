import { DomainHub } from '@/components/shared/DomainHub';

export function Analytics() {
  return (
    <DomainHub
      domain="analytics"
      eyebrow="Analytics"
      title="Analytics & Dashboards"
      subtitle="Streamed executive briefings, narrative-rich dashboards, and forward-looking forecasting — backed by 10 analytics agents."
      subpages={[
        { to: '/analytics/executive', label: 'Executive Briefing', description: 'Streamed monthly briefing combining MLS KPIs and external benchmarks.', metric: { label: 'avg read', value: '4.5 min' } },
        { to: '/agents', label: 'Agent Topology', description: 'Force-directed map of all 67 agents with live status.', metric: { label: 'agents', value: '67' } },
      ]}
    />
  );
}

import { DomainHub } from '@/components/shared/DomainHub';

export function MISHub() {
  return (
    <DomainHub
      domain="mis"
      eyebrow="MIS · Data"
      title="Management Information"
      subtitle="Pipelines, quality, anomalies, and report generation. 12 agents keeping the warehouse trustworthy and the answers fast."
      subpages={[
        { to: '/mis/pipelines', label: 'Pipelines', description: 'Live status across LMS, HRMS, ERP, vendor, and feedback feeds.', metric: { label: 'healthy', value: '20 / 21' } },
        { to: '/mis/reports', label: 'Reports', description: 'Standard library + on-demand generator with NL prompts.', metric: { label: 'this month', value: '432' } },
        { to: '/mis/anomalies', label: 'Anomalies', description: 'AI-detected KPI anomalies with explanations and suggested actions.', metric: { label: 'open', value: '3' } },
      ]}
    />
  );
}

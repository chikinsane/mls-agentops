import { DomainHub } from '@/components/shared/DomainHub';

export function VendorHub() {
  return (
    <DomainHub
      domain="vendor"
      eyebrow="Vendor Management"
      title="Vendor"
      subtitle="From RFP to invoice — 11 agents drive sourcing, contract intelligence, SLA, trainer lifecycle, and spend analytics."
      subpages={[
        { to: '/vendors/directory', label: 'Vendor Directory', description: 'Health-scored vendor profiles with spend, SLA, and NPS rollups.', metric: { label: 'active', value: '64' } },
        { to: '/vendors/rfp', label: 'RFP Workbench', description: 'AI-drafted RFP wizard with side-by-side bid scoring.', metric: { label: 'in-flight', value: '4' } },
        { to: '/vendors/contracts', label: 'Contracts', description: 'Renewal pipeline, AI contract summaries, SLA / obligation tracking.', metric: { label: 'expiring 90d', value: '7' } },
        { to: '/vendors/invoices', label: 'Invoice Validation', description: 'Three-way match with discrepancy flagging and dispute workflow.', metric: { label: 'pending', value: '11' } },
        { to: '/vendors/trainers', label: 'Trainer Scorecards', description: 'Aggregated NPS, credentials, delivery count per trainer.', metric: { label: 'active', value: '87' } },
      ]}
    />
  );
}

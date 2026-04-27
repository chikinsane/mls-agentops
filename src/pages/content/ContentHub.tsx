import { DomainHub } from '@/components/shared/DomainHub';

export function ContentHub() {
  return (
    <DomainHub
      domain="content"
      eyebrow="Content Management"
      title="Content"
      subtitle="Curate, enrich, generate, and govern the learning catalogue. 12 specialist agents working across discovery, metadata, accessibility, lifecycle, and generation."
      subpages={[
        { to: '/content/queue', label: 'Curation Queue', description: 'AI-curated items pending approval, sorted by Content Quality Index.', metric: { label: 'pending', value: '36' } },
        { to: '/content/catalogue', label: 'Catalogue', description: 'Search, filter, and govern every approved content asset.', metric: { label: 'live items', value: '2,940' } },
        { to: '/content/generate', label: 'Generative Studio', description: 'Stream first-draft outlines, scenarios, quizzes, and microlearning.', metric: { label: 'drafts / wk', value: '47' } },
        { to: '/content/lifecycle', label: 'Lifecycle Alerts', description: 'Items approaching staleness, regulatory expiry, or low engagement.', metric: { label: 'attention', value: '38' } },
      ]}
    />
  );
}

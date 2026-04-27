import type {
  KPI, HITLTask, ActivityEvent, ContentItem, Vendor, LearningEvent,
  Pipeline, Anomaly, Report, DomainSummary,
} from '@/types';

export const KPIS: KPI[] = [
  {
    id: 'learners',
    label: 'Active Learners',
    value: '12,840',
    delta: 4.8,
    trend: [11200, 11500, 11900, 12100, 12380, 12600, 12840],
  },
  {
    id: 'events',
    label: 'Events This Week',
    value: '38',
    delta: 12,
    trend: [22, 28, 31, 26, 33, 35, 38],
  },
  {
    id: 'nps',
    label: 'NPS Score',
    value: '+58',
    delta: 3.4,
    trend: [42, 46, 49, 53, 55, 56, 58],
  },
  {
    id: 'hitl',
    label: 'Open HITL Tasks',
    value: '14',
    delta: -22,
    trend: [28, 24, 22, 19, 18, 16, 14],
  },
  {
    id: 'health',
    label: 'Agent Health',
    value: '97.4%',
    delta: 0.4,
    trend: [96.1, 96.4, 96.6, 96.9, 97.1, 97.2, 97.4],
  },
];

export const DOMAIN_SUMMARIES: DomainSummary[] = [
  {
    id: 'content',
    name: 'Content',
    tagline: 'Curate, enrich, generate, govern',
    status: 'green',
    agentCount: 12,
    activeAgents: 9,
    keyMetric: { label: 'CQI Avg', value: '84.2' },
    lastAction: 'Curation Agent approved 36 items',
    color: '#0EA5E9',
  },
  {
    id: 'vendor',
    name: 'Vendor',
    tagline: 'Source, contract, invoice, score',
    status: 'amber',
    agentCount: 11,
    activeAgents: 7,
    keyMetric: { label: 'YTD Spend', value: '£4.2M' },
    lastAction: 'Invoice Agent flagged £14k discrepancy',
    color: '#F97316',
  },
  {
    id: 'admin',
    name: 'Learning Admin',
    tagline: 'Schedule, run, support, comply',
    status: 'green',
    agentCount: 15,
    activeAgents: 11,
    keyMetric: { label: 'Compliance', value: '88.4%' },
    lastAction: 'Scheduling Agent placed 8 sessions',
    color: '#10B981',
  },
  {
    id: 'mis',
    name: 'MIS',
    tagline: 'Pipelines, quality, anomalies, reports',
    status: 'green',
    agentCount: 12,
    activeAgents: 10,
    keyMetric: { label: 'Pipelines OK', value: '20 / 21' },
    lastAction: 'Anomaly Agent surfaced 2 new alerts',
    color: '#A855F7',
  },
  {
    id: 'analytics',
    name: 'Analytics',
    tagline: 'Insight, narrative, briefings, ROI',
    status: 'green',
    agentCount: 10,
    activeAgents: 6,
    keyMetric: { label: 'Briefings / Mo', value: '12' },
    lastAction: 'Executive Briefing dispatched 09:14',
    color: '#6366F1',
  },
];

export const HITL_TASKS: HITLTask[] = [
  {
    id: 'hitl-001',
    agentId: 'vendor-invoice',
    agentName: 'Invoice Validation Agent',
    domain: 'vendor',
    taskType: 'Approve invoice with discrepancy',
    confidence: 0.62,
    aiRecommendation:
      'Hold — invoice INV-44219 from Skylark Learning shows £14,200 over PO. Day-rate aligns with contract but workshop count exceeds approved scope by 4 sessions.',
    context:
      'Contract caps Q2 to 18 cohort sessions; current YTD = 22. Vendor cites verbal extension by Programme Lead.',
    priority: 'high',
    createdAt: new Date(Date.now() - 28 * 60_000).toISOString(),
  },
  {
    id: 'hitl-002',
    agentId: 'admin-compliance',
    agentName: 'Compliance Tracking Agent',
    domain: 'admin',
    taskType: 'Director-level escalation',
    confidence: 0.71,
    aiRecommendation:
      'Escalate — Risk & Conduct training: 14 directors overdue > 21 days. Recommend escalation note to CRO and time-bound 5-day commitment letter.',
    context: '8 directors are recidivist (overdue last cycle too). 3 are on long-term leave.',
    priority: 'high',
    createdAt: new Date(Date.now() - 49 * 60_000).toISOString(),
  },
  {
    id: 'hitl-003',
    agentId: 'content-generative',
    agentName: 'Generative Content Agent',
    domain: 'content',
    taskType: 'First-draft of leadership scenario',
    confidence: 0.74,
    aiRecommendation:
      'Draft v1 of the "Difficult Conversations: Performance" scenario with 6 branching choices, 4 expert reflections, and 1 red-flag misstep. Reading level B2.',
    context: 'Audience: 480 mid-managers. Sponsor: People & Culture VP.',
    priority: 'medium',
    createdAt: new Date(Date.now() - 65 * 60_000).toISOString(),
  },
  {
    id: 'hitl-004',
    agentId: 'mis-anomaly',
    agentName: 'Anomaly Detection Agent',
    domain: 'mis',
    taskType: 'Critical KPI anomaly investigation',
    confidence: 0.68,
    aiRecommendation:
      'Investigate — completion rate on "Cyber Foundations" dropped 9.4 pts WoW, isolated to APAC region. Likely cause: SSO outage 22–24 Apr; backfill expected.',
    context: 'No content change in window. APAC LMS sync delayed 11h on 23 Apr.',
    priority: 'critical',
    createdAt: new Date(Date.now() - 12 * 60_000).toISOString(),
  },
  {
    id: 'hitl-005',
    agentId: 'analytics-executive',
    agentName: 'Executive Intelligence Agent',
    domain: 'analytics',
    taskType: 'Briefing pre-publication review',
    confidence: 0.78,
    aiRecommendation:
      'May briefing draft ready. Highlights: NPS +58, RoI +38% YTD, talent-market signal: 6% wage inflation in regulated risk roles.',
    context: 'Audience: ExCo. Tone: confident, data-led, 4.5 min read.',
    priority: 'medium',
    createdAt: new Date(Date.now() - 95 * 60_000).toISOString(),
  },
  {
    id: 'hitl-006',
    agentId: 'vendor-renewal',
    agentName: 'Renewal Recommendation Agent',
    domain: 'vendor',
    taskType: 'Renewal recommendation',
    confidence: 0.69,
    aiRecommendation:
      'Renegotiate — Lumen Talent contract expiring 30 Jun. Recommend 8% rate reduction + extended SLAs based on 18-month performance.',
    context: '94% SLA compliance, NPS +52, but 22% above market median day-rate.',
    priority: 'high',
    createdAt: new Date(Date.now() - 142 * 60_000).toISOString(),
  },
  {
    id: 'hitl-007',
    agentId: 'admin-scheduling',
    agentName: 'Scheduling Agent',
    domain: 'admin',
    taskType: 'Cross-region clash',
    confidence: 0.66,
    aiRecommendation:
      'Hold — proposed slot for "Sustainability Foundations" overlaps with EMEA leadership offsite (16 May).',
    context: '124 enrolled across 6 regions. Alternate window: 28 May.',
    priority: 'medium',
    createdAt: new Date(Date.now() - 180 * 60_000).toISOString(),
  },
  {
    id: 'hitl-008',
    agentId: 'content-rights',
    agentName: 'Content Rights Agent',
    domain: 'content',
    taskType: 'Usage cap breach',
    confidence: 0.55,
    aiRecommendation:
      'Pause — Harvard Manage Mentor "Negotiating" module is at 96% of annual usage cap (1200 of 1250). Estimated overage by 14 May.',
    context: 'Renewal in 47 days. Auto-pause configured at 100%.',
    priority: 'critical',
    createdAt: new Date(Date.now() - 6 * 60_000).toISOString(),
  },
];

export const ACTIVITY_FEED: ActivityEvent[] = [
  { id: 'a1', agentId: 'content-curation', agentName: 'Curation Agent', domain: 'content', action: 'Approved 36 items, CQI ≥ 88', result: 'success', timestamp: new Date(Date.now() - 90_000).toISOString() },
  { id: 'a2', agentId: 'admin-scheduling', agentName: 'Scheduling Agent', domain: 'admin', action: 'Placed 8 sessions for May cohort', result: 'success', timestamp: new Date(Date.now() - 220_000).toISOString() },
  { id: 'a3', agentId: 'vendor-invoice', agentName: 'Invoice Validation Agent', domain: 'vendor', action: 'Flagged INV-44219 for review', result: 'escalated', timestamp: new Date(Date.now() - 300_000).toISOString() },
  { id: 'a4', agentId: 'mis-anomaly', agentName: 'Anomaly Detection Agent', domain: 'mis', action: 'Detected APAC completion drop', result: 'escalated', timestamp: new Date(Date.now() - 480_000).toISOString() },
  { id: 'a5', agentId: 'analytics-executive', agentName: 'Executive Intelligence Agent', domain: 'analytics', action: 'May briefing draft generated', result: 'success', timestamp: new Date(Date.now() - 600_000).toISOString() },
  { id: 'a6', agentId: 'admin-nps', agentName: 'NPS Analytics Agent', domain: 'admin', action: 'Theme cluster: "facilitator pace"', result: 'success', timestamp: new Date(Date.now() - 780_000).toISOString() },
  { id: 'a7', agentId: 'mis-quality', agentName: 'Data Quality Agent', domain: 'mis', action: 'Quarantined 12 records, HRMS feed', result: 'success', timestamp: new Date(Date.now() - 920_000).toISOString() },
  { id: 'a8', agentId: 'content-lifecycle', agentName: 'Content Lifecycle Agent', domain: 'content', action: 'Refresh: 5 GDPR items < 30d expiry', result: 'success', timestamp: new Date(Date.now() - 1100_000).toISOString() },
  { id: 'a9', agentId: 'admin-comms', agentName: 'Learner Communications Agent', domain: 'admin', action: '12,400 nudges delivered, +11% lift', result: 'success', timestamp: new Date(Date.now() - 1340_000).toISOString() },
  { id: 'a10', agentId: 'vendor-sla', agentName: 'SLA Monitoring Agent', domain: 'vendor', action: 'Skylark SLA breach Apr W3', result: 'escalated', timestamp: new Date(Date.now() - 1500_000).toISOString() },
  { id: 'a11', agentId: 'content-qa', agentName: 'Content QA Agent', domain: 'content', action: 'WCAG-fail blocked: 2 items', result: 'success', timestamp: new Date(Date.now() - 1700_000).toISOString() },
  { id: 'a12', agentId: 'platform-trust', agentName: 'Trust & Safety Agent', domain: 'platform', action: 'Off-policy generation blocked', result: 'success', timestamp: new Date(Date.now() - 1900_000).toISOString() },
];

export const CONTENT_QUEUE: ContentItem[] = [
  { id: 'c1', title: 'AI-Augmented Negotiation: 5-Step Playbook', source: 'Coursera Plus', cqi: 92, tags: ['Leadership', 'Negotiation', 'AI'], audienceFit: 88, duration: '38 min', format: 'course', status: 'pending', freshness: 96 },
  { id: 'c2', title: 'EU AI Act for People Leaders', source: 'Internal · Legal', cqi: 89, tags: ['Compliance', 'AI', 'EMEA'], audienceFit: 91, duration: '22 min', format: 'microlearning', status: 'pending', freshness: 100 },
  { id: 'c3', title: 'High-Stakes Conversations (HBR Series)', source: 'Harvard Manage Mentor', cqi: 95, tags: ['Leadership', 'Communication'], audienceFit: 86, duration: '1h 12m', format: 'video', status: 'pending', freshness: 84 },
  { id: 'c4', title: 'Cybersecurity Foundations (Refresh)', source: 'KnowBe4', cqi: 81, tags: ['Cyber', 'Compliance'], audienceFit: 79, duration: '45 min', format: 'course', status: 'pending', freshness: 92 },
  { id: 'c5', title: 'Operational Risk Quick Wins', source: 'Internal · Risk', cqi: 76, tags: ['Risk', 'Ops'], audienceFit: 72, duration: '14 min', format: 'microlearning', status: 'pending', freshness: 65 },
  { id: 'c6', title: 'Inclusive Hiring Workshop Recording', source: 'Catalyst', cqi: 87, tags: ['DE&I', 'Hiring'], audienceFit: 84, duration: '1h 04m', format: 'video', status: 'pending', freshness: 78 },
  { id: 'c7', title: 'Generative AI for Analysts (cohort)', source: 'DeepLearning.AI', cqi: 90, tags: ['AI', 'Data', 'Analyst'], audienceFit: 92, duration: '4 weeks', format: 'course', status: 'pending', freshness: 98 },
  { id: 'c8', title: 'Pulse Check: Q2 Talent Trends', source: 'Bersin', cqi: 73, tags: ['Trends', 'HR'], audienceFit: 67, duration: '12 min', format: 'podcast', status: 'pending', freshness: 88 },
  { id: 'c9', title: 'Climate-First Decision Frameworks', source: 'INSEAD Online', cqi: 84, tags: ['Sustainability', 'Strategy'], audienceFit: 81, duration: '2h 10m', format: 'course', status: 'pending', freshness: 90 },
];

export const VENDORS: Vendor[] = [
  { id: 'v1', name: 'Skylark Learning', category: 'Leadership', healthScore: 78, contractStatus: 'active', spendYTD: 462000, slaCompliance: 92, npsAvg: 54, lastActivity: '2 days ago', contractExpiry: '2026-09-30' },
  { id: 'v2', name: 'Lumen Talent', category: 'Behavioural', healthScore: 84, contractStatus: 'expiring', spendYTD: 318000, slaCompliance: 94, npsAvg: 52, lastActivity: '4 days ago', contractExpiry: '2026-06-30' },
  { id: 'v3', name: 'CodePath Labs', category: 'Technical', healthScore: 91, contractStatus: 'active', spendYTD: 510000, slaCompliance: 99, npsAvg: 67, lastActivity: 'Today', contractExpiry: '2027-01-15' },
  { id: 'v4', name: 'Northstar Compliance', category: 'Compliance', healthScore: 73, contractStatus: 'renewal', spendYTD: 224000, slaCompliance: 88, npsAvg: 47, lastActivity: '1 day ago', contractExpiry: '2026-05-31' },
  { id: 'v5', name: 'Aurora Coaching', category: 'Coaching', healthScore: 88, contractStatus: 'active', spendYTD: 196000, slaCompliance: 96, npsAvg: 62, lastActivity: 'Today', contractExpiry: '2026-12-31' },
  { id: 'v6', name: 'Helix Simulations', category: 'Simulation', healthScore: 86, contractStatus: 'active', spendYTD: 372000, slaCompliance: 93, npsAvg: 59, lastActivity: '3 days ago', contractExpiry: '2027-03-22' },
  { id: 'v7', name: 'Forum Insight', category: 'Research', healthScore: 65, contractStatus: 'expiring', spendYTD: 84000, slaCompliance: 81, npsAvg: 38, lastActivity: '8 days ago', contractExpiry: '2026-05-15' },
  { id: 'v8', name: 'Catalyst Diversity', category: 'DE&I', healthScore: 90, contractStatus: 'active', spendYTD: 142000, slaCompliance: 97, npsAvg: 64, lastActivity: 'Today', contractExpiry: '2026-11-30' },
  { id: 'v9', name: 'Reuters Risk Academy', category: 'Risk', healthScore: 81, contractStatus: 'active', spendYTD: 305000, slaCompliance: 95, npsAvg: 58, lastActivity: '2 days ago', contractExpiry: '2027-02-28' },
];

export const EVENTS: LearningEvent[] = [
  { id: 'e1', title: 'Negotiating Across Cultures · APAC', trainer: 'Wei Zhang', venue: 'Hong Kong Hub', startsAt: '2026-04-29T09:00:00', duration: '6h', enrolment: { current: 22, capacity: 24 }, stage: 'confirmed', modality: 'in-person', tags: ['Leadership', 'APAC'] },
  { id: 'e2', title: 'EU AI Act Briefing · Risk & Conduct', trainer: 'Iliana Marković', venue: 'Virtual', startsAt: '2026-04-30T13:00:00', duration: '90 min', enrolment: { current: 178, capacity: 250 }, stage: 'confirmed', modality: 'virtual', tags: ['Compliance', 'AI'] },
  { id: 'e3', title: 'Difficult Conversations Workshop', trainer: 'Joseph Okafor', venue: 'London Studio 2', startsAt: '2026-05-02T10:00:00', duration: '4h', enrolment: { current: 14, capacity: 16 }, stage: 'confirmed', modality: 'in-person', tags: ['Leadership'] },
  { id: 'e4', title: 'GenAI for Analysts · Cohort 4', trainer: 'Priya Mehta', venue: 'Hybrid · Mumbai', startsAt: '2026-05-04T09:30:00', duration: '4 weeks', enrolment: { current: 32, capacity: 40 }, stage: 'planned', modality: 'hybrid', tags: ['AI', 'Data'] },
  { id: 'e5', title: 'Sustainability Foundations', trainer: 'Marcus Bernier', venue: 'Virtual', startsAt: '2026-05-16T14:00:00', duration: '120 min', enrolment: { current: 124, capacity: 180 }, stage: 'planned', modality: 'virtual', tags: ['Sustainability'] },
  { id: 'e6', title: 'Cyber Foundations · Annual Refresh', trainer: 'KnowBe4 Self-paced', venue: 'LMS', startsAt: '2026-04-15T00:00:00', duration: '45 min', enrolment: { current: 4280, capacity: 4600 }, stage: 'in-progress', modality: 'virtual', tags: ['Cyber', 'Compliance'] },
  { id: 'e7', title: 'Inclusive Hiring · Manager Cohort', trainer: 'Rachel Adeyemi', venue: 'New York Hub', startsAt: '2026-05-09T09:30:00', duration: '6h', enrolment: { current: 18, capacity: 20 }, stage: 'confirmed', modality: 'in-person', tags: ['DE&I'] },
  { id: 'e8', title: 'Climate-First Strategy Lab', trainer: 'INSEAD Faculty', venue: 'Singapore Hub', startsAt: '2026-05-22T09:00:00', duration: '2 days', enrolment: { current: 24, capacity: 30 }, stage: 'planned', modality: 'in-person', tags: ['Sustainability', 'Strategy'] },
];

export const PIPELINES: Pipeline[] = [
  { id: 'p1', name: 'LMS · Cornerstone', source: 'lms.cornerstone', status: 'healthy', lastSync: '4 min ago', recordsToday: 184_320, latencyMs: 1180, qualityScore: 98 },
  { id: 'p2', name: 'HRMS · Workday', source: 'workday.api', status: 'healthy', lastSync: '12 min ago', recordsToday: 64_220, latencyMs: 2104, qualityScore: 96 },
  { id: 'p3', name: 'Finance / ERP · SAP', source: 'sap.s4', status: 'degraded', lastSync: '1h ago', recordsToday: 12_140, latencyMs: 8400, qualityScore: 88 },
  { id: 'p4', name: 'Vendor Portal', source: 'coupa.api', status: 'healthy', lastSync: '8 min ago', recordsToday: 1_842, latencyMs: 980, qualityScore: 94 },
  { id: 'p5', name: 'Feedback · Qualtrics', source: 'qualtrics.api', status: 'healthy', lastSync: '6 min ago', recordsToday: 4_204, latencyMs: 720, qualityScore: 97 },
  { id: 'p6', name: 'Calendar · MS Graph', source: 'graph.events', status: 'healthy', lastSync: '2 min ago', recordsToday: 9_440, latencyMs: 540, qualityScore: 99 },
  { id: 'p7', name: 'BI Warehouse · Snowflake', source: 'snowflake.dw', status: 'healthy', lastSync: '5 min ago', recordsToday: 312_400, latencyMs: 1840, qualityScore: 95 },
  { id: 'p8', name: 'Identity · Entra ID', source: 'entra.api', status: 'healthy', lastSync: '3 min ago', recordsToday: 45_300, latencyMs: 360, qualityScore: 99 },
];

export const ANOMALIES: Anomaly[] = [
  { id: 'an1', metric: 'APAC Cyber Foundations completion', severity: 'critical', detectedAt: '12 min ago', delta: '-9.4 pts WoW', explanation: 'Likely SSO outage 22–24 Apr (APAC LMS sync delay 11h). No content change in window.', suggestedAction: 'Backfill expected — confirm Identity team and re-baseline.', acknowledged: false },
  { id: 'an2', metric: 'Skylark Learning SLA', severity: 'high', detectedAt: '47 min ago', delta: '-3.1 pts MoM', explanation: 'Two breach events in W3 (delayed materials). Vendor cites trainer illness.', suggestedAction: 'Escalate per contract clause 4.2; calc credit £8.4k.', acknowledged: false },
  { id: 'an3', metric: 'Manager-cohort NPS', severity: 'medium', detectedAt: '2h ago', delta: '-4 pts QoQ', explanation: 'Theme cluster: "facilitator pace". Concentrated in cohort 14 and 15.', suggestedAction: 'Brief cohort-15 facilitators; rotate next cohort\'s lead.', acknowledged: false },
  { id: 'an4', metric: 'Generative content cost / draft', severity: 'low', detectedAt: '5h ago', delta: '+12% MoM', explanation: 'Longer scenarios drove token usage up; max_tokens tuned higher.', suggestedAction: 'Review max_tokens default; consider chunking long scenarios.', acknowledged: true },
];

export const REPORTS: Report[] = [
  { id: 'r1', name: 'Monthly Compliance Roll-Up', category: 'compliance', schedule: 'Monthly · 1st', lastRun: 'Apr 1', subscribers: 24, formats: ['PDF', 'XLSX'] },
  { id: 'r2', name: 'NPS Trend & Drivers', category: 'NPS', schedule: 'Weekly · Mon', lastRun: 'Apr 22', subscribers: 18, formats: ['PDF'] },
  { id: 'r3', name: 'Vendor Spend Variance', category: 'spend', schedule: 'Monthly · 5th', lastRun: 'Apr 5', subscribers: 11, formats: ['XLSX', 'CSV'] },
  { id: 'r4', name: 'Programme Utilisation', category: 'utilisation', schedule: 'Weekly · Fri', lastRun: 'Apr 19', subscribers: 16, formats: ['PDF', 'XLSX'] },
  { id: 'r5', name: 'Executive Briefing', category: 'executive', schedule: 'Monthly · 25th', lastRun: 'Mar 25', subscribers: 9, formats: ['PDF'] },
  { id: 'r6', name: 'Trainer Scorecards', category: 'utilisation', schedule: 'Quarterly', lastRun: 'Apr 1', subscribers: 6, formats: ['PDF'] },
];

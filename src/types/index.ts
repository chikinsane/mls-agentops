export type AgentDomain = 'content' | 'vendor' | 'admin' | 'mis' | 'analytics' | 'platform';
export type AgentMode = 'automation' | 'augmentation' | 'amplification' | 'analytics';
export type AgentLevel = 'orchestrator' | 'specialist' | 'sub-agent';
export type AgentStatus = 'idle' | 'running' | 'waiting_hitl' | 'error' | 'disabled';
export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type RAG = 'green' | 'amber' | 'red';

export interface Agent {
  id: string;
  name: string;
  domain: AgentDomain;
  mode: AgentMode;
  level: AgentLevel;
  status: AgentStatus;
  confidenceThreshold: number;
  tasksToday: number;
  successRate: number;
  lastActive: string;
  parentAgentId?: string;
  description: string;
  capabilities: string[];
  decisionRules: string[];
  metricLabel: string;
  metricValue: string;
}

export interface DomainSummary {
  id: AgentDomain;
  name: string;
  tagline: string;
  status: RAG;
  agentCount: number;
  activeAgents: number;
  keyMetric: { label: string; value: string };
  lastAction: string;
  color: string;
}

export interface KPI {
  id: string;
  label: string;
  value: string;
  delta: number;
  trend: number[];
  unit?: string;
}

export interface HITLTask {
  id: string;
  agentId: string;
  agentName: string;
  domain: AgentDomain;
  taskType: string;
  confidence: number;
  aiRecommendation: string;
  context: string;
  priority: Priority;
  createdAt: string;
  payload?: Record<string, unknown>;
}

export interface ActivityEvent {
  id: string;
  agentId: string;
  agentName: string;
  domain: AgentDomain;
  action: string;
  result: 'success' | 'escalated' | 'failed';
  timestamp: string;
}

export interface ContentItem {
  id: string;
  title: string;
  source: string;
  cqi: number;
  tags: string[];
  audienceFit: number;
  duration: string;
  format: 'video' | 'article' | 'course' | 'podcast' | 'microlearning';
  status: 'pending' | 'approved' | 'rejected' | 'on-hold';
  freshness: number;
  thumbnail?: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  healthScore: number;
  contractStatus: 'active' | 'expiring' | 'expired' | 'renewal';
  spendYTD: number;
  slaCompliance: number;
  npsAvg: number;
  lastActivity: string;
  contractExpiry: string;
}

export interface LearningEvent {
  id: string;
  title: string;
  trainer: string;
  venue: string;
  startsAt: string;
  duration: string;
  enrolment: { current: number; capacity: number };
  stage: 'planned' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  modality: 'in-person' | 'virtual' | 'hybrid';
  tags: string[];
}

export interface Pipeline {
  id: string;
  name: string;
  source: string;
  status: 'healthy' | 'degraded' | 'failed';
  lastSync: string;
  recordsToday: number;
  latencyMs: number;
  qualityScore: number;
}

export interface Anomaly {
  id: string;
  metric: string;
  severity: Priority;
  detectedAt: string;
  delta: string;
  explanation: string;
  suggestedAction: string;
  acknowledged: boolean;
}

export interface Report {
  id: string;
  name: string;
  category: 'compliance' | 'NPS' | 'spend' | 'utilisation' | 'executive';
  schedule: string;
  lastRun: string;
  subscribers: number;
  formats: ('PDF' | 'XLSX' | 'CSV')[];
}

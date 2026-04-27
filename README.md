# MLS-AgentOps · EY Orbit

Enterprise AI Agent Swarm for Managed Learning Services.

**67 agents · 5 domains · 27 routes**

## What it is

A production-grade SPA that serves as the operational command centre for a Managed Learning Service powered by an AI agent swarm. It gives L&D administrators, programme managers, procurement leads, and senior stakeholders a unified interface to monitor, direct, and interact with 67 agents across:

- **Content Management** — 12 agents (Curation, Metadata, QA, Lifecycle, Generative, Localisation, Personalisation, Search, Rights, Engagement, Accessibility, plus orchestrator)
- **Vendor Management** — 11 agents (RFP, Scoring, Contract Intelligence, Invoice, SLA, Trainer Lifecycle, Onboarding, Spend Analytics, Risk, Renewal, plus orchestrator)
- **Learning Admin** — 15 agents (Scheduling, Event Ops, Trainer Coordination, Feedback, NPS Analytics, Sentiment, Compliance, Communications, Nudge, Venue, Attendance, Helpdesk, Credential, Policy Q&A, plus orchestrator)
- **MIS** — 12 agents (Pipeline, Quality, Anomaly, Report, NL Query, Benchmark, Forecast, Lineage, PII, Cost, Export, plus orchestrator)
- **Analytics** — 10 agents (Executive Intelligence, Narrative, Dashboard, Talent Signal, Programme Impact, Skill Inventory, Investment ROI, Inclusion, Story Builder, plus orchestrator)
- **Platform** — 7 agents (HITL Routing, Governance & Audit, Policy Engine, Secrets, Inference Cost, Trust & Safety, plus orchestrator)

## Tech

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** with the EY Orbit design system
- **React Router 6** with lazy-loaded routes
- **Zustand** for UI state
- **Recharts** + **D3.js** for charts and the agent topology
- **Framer Motion** for animations
- **Netlify Functions** (Node 20) for the agent execution layer (set `ANTHROPIC_API_KEY` in Netlify dashboard)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push the repo to GitHub.
2. In Netlify, "Add new site → Import an existing project" and pick the repo.
3. Build settings (already in `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Set `ANTHROPIC_API_KEY` in **Site settings → Environment variables**.
5. Deploy.

## Highlights

- **Agent Library** (`/library`) — browse all 67 agents, filter by domain / mode / level, drill into capabilities, decision rules, and the system prompt.
- **Agent Topology** (`/agents`) — interactive D3 force-directed graph; drag, zoom, click-through.
- **HITL Queue** (`/agents/hitl`) — Approve / Reject / Edit flow on every escalation.
- **Ask Orbit** (`/nlq`) — streaming natural-language interface over the swarm state.

## Status

Frontend MVP is feature-complete with mock data. The Netlify Functions layer described in the PRD is scaffolded as the deployment target — wire `ANTHROPIC_API_KEY` and FaunaDB credentials to switch off mock data.

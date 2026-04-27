import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

const CommandCentre = lazy(() => import('@/pages/CommandCentre').then((m) => ({ default: m.CommandCentre })));
const AgentLibrary = lazy(() => import('@/pages/AgentLibrary').then((m) => ({ default: m.AgentLibrary })));
const AgentDetail = lazy(() => import('@/pages/AgentDetail').then((m) => ({ default: m.AgentDetail })));
const NLQ = lazy(() => import('@/pages/NLQ').then((m) => ({ default: m.NLQ })));
const HITLQueue = lazy(() => import('@/pages/HITLQueue').then((m) => ({ default: m.HITLQueue })));
const AgentTopology = lazy(() => import('@/pages/AgentTopology').then((m) => ({ default: m.AgentTopology })));

const ContentHub = lazy(() => import('@/pages/content/ContentHub').then((m) => ({ default: m.ContentHub })));
const ContentQueue = lazy(() => import('@/pages/content/ContentQueue').then((m) => ({ default: m.ContentQueue })));
const ContentCatalogue = lazy(() => import('@/pages/content/ContentCatalogue').then((m) => ({ default: m.ContentCatalogue })));
const ContentGenerate = lazy(() => import('@/pages/content/ContentGenerate').then((m) => ({ default: m.ContentGenerate })));
const ContentLifecycle = lazy(() => import('@/pages/content/ContentLifecycle').then((m) => ({ default: m.ContentLifecycle })));

const VendorHub = lazy(() => import('@/pages/vendor/VendorHub').then((m) => ({ default: m.VendorHub })));
const VendorDirectory = lazy(() => import('@/pages/vendor/VendorDirectory').then((m) => ({ default: m.VendorDirectory })));
const VendorRFP = lazy(() => import('@/pages/vendor/VendorRFP').then((m) => ({ default: m.VendorRFP })));
const VendorContracts = lazy(() => import('@/pages/vendor/VendorContracts').then((m) => ({ default: m.VendorContracts })));
const VendorInvoices = lazy(() => import('@/pages/vendor/VendorInvoices').then((m) => ({ default: m.VendorInvoices })));
const VendorTrainers = lazy(() => import('@/pages/vendor/VendorTrainers').then((m) => ({ default: m.VendorTrainers })));

const AdminHub = lazy(() => import('@/pages/admin/AdminHub').then((m) => ({ default: m.AdminHub })));
const AdminSchedule = lazy(() => import('@/pages/admin/AdminSchedule').then((m) => ({ default: m.AdminSchedule })));
const AdminEvents = lazy(() => import('@/pages/admin/AdminEvents').then((m) => ({ default: m.AdminEvents })));
const AdminTrainers = lazy(() => import('@/pages/admin/AdminTrainers').then((m) => ({ default: m.AdminTrainers })));
const AdminNPS = lazy(() => import('@/pages/admin/AdminNPS').then((m) => ({ default: m.AdminNPS })));
const AdminCompliance = lazy(() => import('@/pages/admin/AdminCompliance').then((m) => ({ default: m.AdminCompliance })));

const MISHub = lazy(() => import('@/pages/mis/MISHub').then((m) => ({ default: m.MISHub })));
const MISPipelines = lazy(() => import('@/pages/mis/MISPipelines').then((m) => ({ default: m.MISPipelines })));
const MISReports = lazy(() => import('@/pages/mis/MISReports').then((m) => ({ default: m.MISReports })));
const MISAnomalies = lazy(() => import('@/pages/mis/MISAnomalies').then((m) => ({ default: m.MISAnomalies })));

const Analytics = lazy(() => import('@/pages/analytics/Analytics').then((m) => ({ default: m.Analytics })));
const ExecutiveBriefing = lazy(() => import('@/pages/analytics/ExecutiveBriefing').then((m) => ({ default: m.ExecutiveBriefing })));

const Loader = () => (
  <div className="flex items-center justify-center h-[60vh]">
    <div className="w-8 h-8 rounded-full border-2 border-soft border-t-transparent animate-spin"
      style={{ borderTopColor: '#A78BFA' }} />
  </div>
);

export function App() {
  return (
    <AppShell>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<CommandCentre />} />
          <Route path="/library" element={<AgentLibrary />} />
          <Route path="/library/:agentId" element={<AgentDetail />} />
          <Route path="/nlq" element={<NLQ />} />
          <Route path="/agents" element={<AgentTopology />} />
          <Route path="/agents/hitl" element={<HITLQueue />} />

          <Route path="/content" element={<ContentHub />} />
          <Route path="/content/queue" element={<ContentQueue />} />
          <Route path="/content/catalogue" element={<ContentCatalogue />} />
          <Route path="/content/generate" element={<ContentGenerate />} />
          <Route path="/content/lifecycle" element={<ContentLifecycle />} />

          <Route path="/vendors" element={<VendorHub />} />
          <Route path="/vendors/directory" element={<VendorDirectory />} />
          <Route path="/vendors/rfp" element={<VendorRFP />} />
          <Route path="/vendors/contracts" element={<VendorContracts />} />
          <Route path="/vendors/invoices" element={<VendorInvoices />} />
          <Route path="/vendors/trainers" element={<VendorTrainers />} />

          <Route path="/admin" element={<AdminHub />} />
          <Route path="/admin/schedule" element={<AdminSchedule />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/trainers" element={<AdminTrainers />} />
          <Route path="/admin/nps" element={<AdminNPS />} />
          <Route path="/admin/compliance" element={<AdminCompliance />} />

          <Route path="/mis" element={<MISHub />} />
          <Route path="/mis/pipelines" element={<MISPipelines />} />
          <Route path="/mis/reports" element={<MISReports />} />
          <Route path="/mis/anomalies" element={<MISAnomalies />} />

          <Route path="/analytics" element={<Analytics />} />
          <Route path="/analytics/executive" element={<ExecutiveBriefing />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

const NotFound = () => (
  <div className="flex flex-col items-center justify-center h-[60vh]">
    <div className="text-6xl font-display font-bold gradient-text">404</div>
    <p className="text-secondary mt-3">This orbit is uncharted.</p>
  </div>
);

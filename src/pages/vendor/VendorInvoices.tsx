import { Check, AlertTriangle, Info } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { formatCurrency } from '@/lib/cn';

const INVOICES = [
  { id: 'INV-44219', vendor: 'Skylark Learning', amount: 84200, status: 'flagged', issue: 'Over PO by £14,200 — workshop count exceeds approved scope by 4 sessions.' },
  { id: 'INV-44231', vendor: 'CodePath Labs', amount: 42500, status: 'matched', issue: '3-way match passed.' },
  { id: 'INV-44248', vendor: 'Aurora Coaching', amount: 19800, status: 'matched', issue: '3-way match passed.' },
  { id: 'INV-44256', vendor: 'Northstar Compliance', amount: 28400, status: 'flagged', issue: 'Day-rate above contract by 6%.' },
  { id: 'INV-44272', vendor: 'Helix Simulations', amount: 36200, status: 'matched', issue: '3-way match passed.' },
];

export function VendorInvoices() {
  return (
    <div>
      <PageHeader
        eyebrow="Vendor · Invoices"
        title="Invoice Validation Queue"
        subtitle="Three-way match against PO, contract, and SLA. The Invoice Validation Agent escalates discrepancies > £500 to HITL."
      />
      <div className="space-y-2">
        {INVOICES.map((i) => {
          const flagged = i.status === 'flagged';
          return (
            <div key={i.id} className="glass p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: flagged ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)', border: `1px solid ${flagged ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}` }}>
                {flagged ? <AlertTriangle className="w-4 h-4 text-rag-red" style={{ color: '#EF4444' }} /> : <Check className="w-4 h-4" style={{ color: '#10B981' }} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[12px] font-semibold">{i.id}</span>
                  <span className="text-[12.5px] font-medium">· {i.vendor}</span>
                </div>
                <div className="text-[11.5px] text-muted flex items-start gap-1.5"><Info className="w-3 h-3 shrink-0 mt-0.5" /><span>{i.issue}</span></div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg font-bold">{formatCurrency(i.amount)}</div>
                <span className="chip text-[10px]" style={{ color: flagged ? '#EF4444' : '#10B981', borderColor: flagged ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)' }}>{flagged ? 'Discrepancy' : 'Match OK'}</span>
              </div>
              {flagged && <button className="btn-primary btn">Review</button>}
              {!flagged && <button className="btn">Approve</button>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

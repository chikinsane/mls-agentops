import clsx, { type ClassValue } from 'clsx';
export const cn = (...inputs: ClassValue[]) => clsx(...inputs);

export const formatCurrency = (n: number, currency = 'GBP') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n);

export const formatNumber = (n: number) =>
  new Intl.NumberFormat('en-GB').format(n);

export const relativeTime = (iso: string): string => {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

export const domainColor = (d: string) => {
  switch (d) {
    case 'content': return '#0EA5E9';
    case 'vendor': return '#F97316';
    case 'admin': return '#10B981';
    case 'mis': return '#A855F7';
    case 'analytics': return '#6366F1';
    case 'platform': return '#94A3B8';
    default: return '#64748B';
  }
};

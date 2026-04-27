import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, actions }: Props) {
  return (
    <div className="mb-6 lg:mb-8 flex items-end justify-between gap-4 flex-wrap">
      <div>
        {eyebrow && (
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-1.5">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-3xl lg:text-4xl font-bold leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[14px] text-secondary mt-2 max-w-2xl">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

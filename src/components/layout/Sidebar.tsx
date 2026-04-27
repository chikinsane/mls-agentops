import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Bot, MessageSquare, BookOpen, Building2,
  CalendarRange, Database, BarChart3, ShieldAlert, Network,
  Compass, ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { HITL_TASKS } from '@/data/fixtures';

interface NavItem {
  to: string;
  label: string;
  icon: typeof Compass;
  badge?: number;
  domain?: string;
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    items: [
      { to: '/', label: 'Command Centre', icon: LayoutDashboard },
      { to: '/library', label: 'Agent Library', icon: Bot },
      { to: '/nlq', label: 'Ask Orbit', icon: MessageSquare },
    ],
  },
  {
    label: 'Domains',
    items: [
      { to: '/content', label: 'Content', icon: BookOpen, domain: 'content' },
      { to: '/vendors', label: 'Vendor', icon: Building2, domain: 'vendor' },
      { to: '/admin', label: 'Learning Admin', icon: CalendarRange, domain: 'admin' },
      { to: '/mis', label: 'MIS', icon: Database, domain: 'mis' },
      { to: '/analytics', label: 'Analytics', icon: BarChart3, domain: 'analytics' },
    ],
  },
  {
    label: 'Platform',
    items: [
      { to: '/agents/hitl', label: 'HITL Queue', icon: ShieldAlert, badge: HITL_TASKS.length },
      { to: '/agents', label: 'Agent Topology', icon: Network },
    ],
  },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-[260px] shrink-0 flex-col h-screen sticky top-0 px-4 py-5 border-r border-soft" style={{ background: 'var(--sidebar-bg)', backdropFilter: 'blur(16px)' }}>
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-2 mb-7">
        <div className="relative w-9 h-9 rounded-xl overflow-hidden" style={{ background: 'var(--orbit-grad)' }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <Compass className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="leading-none">
          <div className="font-display font-bold text-[15px]">EY Orbit</div>
          <div className="text-[11px] text-muted mt-0.5 font-medium tracking-wide">MLS-AgentOps</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scroll-thin -mx-1 px-1">
        {NAV.map((group, gi) => (
          <div key={gi} className={cn(gi > 0 && 'mt-6')}>
            {group.label && (
              <div className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-3 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors',
                        isActive
                          ? 'bg-card-hover text-[var(--text-primary)]'
                          : 'text-secondary hover:text-[var(--text-primary)] hover:bg-card',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon className={cn('w-[17px] h-[17px] shrink-0', isActive && 'text-white')}
                          style={isActive ? { color: item.domain ? domainHex(item.domain) : '#A78BFA' } : undefined}
                        />
                        <span className="flex-1">{item.label}</span>
                        {item.badge !== undefined && item.badge > 0 && (
                          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-rag-amber/15 text-rag-amber" style={{ background: 'rgba(245,158,11,0.15)', color: '#F59E0B' }}>
                            {item.badge}
                          </span>
                        )}
                        {isActive && <ChevronRight className="w-3 h-3 text-muted" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer / user */}
      <div className="mt-4 pt-4 border-t border-soft">
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="w-8 h-8 rounded-full" style={{ background: 'var(--orbit-grad)' }} />
          <div className="leading-tight">
            <div className="text-[12.5px] font-medium">Riley Carter</div>
            <div className="text-[10.5px] text-muted">Platform Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

const domainHex = (d: string) => {
  switch (d) {
    case 'content': return '#0EA5E9';
    case 'vendor': return '#F97316';
    case 'admin': return '#10B981';
    case 'mis': return '#A855F7';
    case 'analytics': return '#6366F1';
    default: return '#A78BFA';
  }
};

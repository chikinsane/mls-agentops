import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, Sun, Moon, Bell, Menu } from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';
import { useState } from 'react';
import { HITL_TASKS } from '@/data/fixtures';

export function TopNav() {
  const navigate = useNavigate();
  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const [q, setQ] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      navigate(`/nlq?q=${encodeURIComponent(q.trim())}`);
      setQ('');
    }
  };

  return (
    <header
      className="sticky top-0 z-30 px-4 lg:px-7 h-16 flex items-center gap-3 border-b border-soft"
      style={{ background: 'var(--header-bg)', backdropFilter: 'blur(16px)' }}
    >
      <button className="lg:hidden btn !px-2.5">
        <Menu className="w-4 h-4" />
      </button>

      <form onSubmit={submit} className="flex-1 max-w-2xl">
        <div className="relative">
          <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#A78BFA' }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask Orbit anything — NPS, compliance, vendors, agents…"
            className="w-full bg-card border border-soft rounded-xl pl-10 pr-24 py-2.5 text-[13.5px] text-[var(--text-primary)] placeholder:text-muted focus:outline-none focus:border-[var(--border-card-hover)] transition"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 chip !text-[10px] !py-1">⌘ K</kbd>
        </div>
      </form>

      <button onClick={toggleTheme} className="btn !px-2.5" aria-label="Toggle theme">
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
      <button onClick={() => navigate('/agents/hitl')} className="btn !px-2.5 relative" aria-label="HITL queue">
        <Bell className="w-4 h-4" />
        {HITL_TASKS.length > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white" style={{ background: '#F59E0B' }}>
            {HITL_TASKS.length}
          </span>
        )}
      </button>
    </header>
  );
}

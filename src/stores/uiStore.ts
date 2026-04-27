import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  theme: 'dark' | 'light';
  toggleSidebar: () => void;
  setTheme: (t: 'dark' | 'light') => void;
  toggleTheme: () => void;
}

const stored = (typeof localStorage !== 'undefined' && localStorage.getItem('mls-theme')) as 'dark' | 'light' | null;
const initialTheme: 'dark' | 'light' = stored ?? 'dark';

if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('light', initialTheme === 'light');
}

export const useUIStore = create<UIState>((set, get) => ({
  sidebarOpen: true,
  theme: initialTheme,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setTheme: (t) => {
    document.documentElement.classList.toggle('light', t === 'light');
    localStorage.setItem('mls-theme', t);
    set({ theme: t });
  },
  toggleTheme: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),
}));

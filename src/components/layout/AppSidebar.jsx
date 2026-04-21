import { Brain, ChartColumn, FilePenLine, House, LogOut, Settings, Sparkles, BookOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/utils/cn';

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: House },
  { to: '/app/new-entry', label: 'New Entry', icon: FilePenLine },
  { to: '/app/history', label: 'Journal History', icon: BookOpen },
  { to: '/app/insights', label: 'Bias Insights', icon: ChartColumn },
  { to: '/app/reframe', label: 'Reframing Assistant', icon: Brain },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export function AppSidebar() {
  const { logout, user } = useAuth();
  const { pushToast } = useToast();

  async function handleLogout() {
    await logout();
    pushToast({ title: 'Logged out', description: 'Your reflective workspace has been closed.' });
  }

  return (
    <aside className="flex h-full flex-col rounded-[28px] border border-white/60 bg-slate-950 px-5 py-6 text-slate-200 shadow-soft">
      <NavLink to="/app/dashboard" className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <p className="text-lg font-semibold text-white">ReflectAI</p>
          <p className="text-xs text-slate-400">Reflect. Reframe. Notice patterns.</p>
        </div>
      </NavLink>

      <div className="mt-8 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white',
                  isActive && 'bg-white/10 text-white',
                )
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </div>

      <div className="mt-auto rounded-3xl bg-white/5 p-4">
        <p className="text-sm font-semibold text-white">{user?.displayName || 'Reflective user'}</p>
        <p className="mt-1 text-xs text-slate-400">{user?.email}</p>
        <Button variant="ghost" className="mt-4 w-full justify-start text-slate-200 hover:bg-white/10 hover:text-white" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}

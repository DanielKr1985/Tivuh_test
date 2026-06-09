import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Home as HomeIcon, Building2, UserCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

const tabs = [
  { to: '/admin/dashboard', label: 'נכסים', icon: Building2, end: true },
  { to: '/admin/dashboard/profile', label: 'פרופיל סוכן', icon: UserCircle },
];

export function AdminLayout() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/admin', { replace: true });
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">לוח ניהול</p>
            <h1 className="font-heading text-3xl text-cream">ניהול אתר</h1>
          </div>
          <div className="flex items-center gap-3">
            <NavLink to="/" className="btn-ghost text-xs">
              <HomeIcon className="h-4 w-4" />
              לאתר
            </NavLink>
            <button onClick={handleSignOut} className="btn-outline text-xs">
              <LogOut className="h-4 w-4" />
              התנתק
            </button>
          </div>
        </div>

        <div className="card-surface mb-6 p-2 flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap',
                  isActive
                    ? 'bg-ink-elevated text-gold'
                    : 'text-cream-muted hover:text-cream'
                )
              }
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </NavLink>
          ))}
        </div>

        <Outlet />
      </div>
    </div>
  );
}

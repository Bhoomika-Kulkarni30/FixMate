import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, Flag, Home, LogOut, Settings, ShieldCheck, Users, Wrench, ClipboardList } from 'lucide-react';
import { useAuth } from '../hooks/AuthContext';

const items = [
  { to: '/admin', label: 'Dashboard', icon: Home },
  { to: '/admin/technicians', label: 'Technician Verification', icon: ShieldCheck },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/requests', label: 'Service Requests', icon: ClipboardList },
  { to: '/admin/complaints', label: 'Complaints', icon: Flag },
  { to: '/admin/services', label: 'Services', icon: Wrench },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="min-h-svh bg-bg">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white p-5 md:block">
        <div className="font-extrabold text-brand">FixMate Admin</div>
        <nav className="mt-8 space-y-1">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-bg'}`
              }
            >
              <i.icon size={18} />
              {i.label}
            </NavLink>
          ))}
        </nav>
        <button className="mt-8 flex items-center gap-2 px-3 text-sm text-muted" onClick={() => { logout(); nav('/'); }}>
          <LogOut size={16} /> Sign out
        </button>
      </aside>
      <div className="md:pl-64">
        <header className="sticky top-0 z-20 overflow-x-auto border-b border-line bg-white px-3 py-2 md:hidden">
          <div className="flex min-w-max gap-3 text-sm">
            {items.map((i) => (
              <NavLink key={i.to} to={i.to} className={({ isActive }) => isActive ? 'text-brand font-semibold' : 'text-muted'}>
                {i.label}
              </NavLink>
            ))}
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

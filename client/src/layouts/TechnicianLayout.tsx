import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Briefcase, Clock, Home, IndianRupee, LogOut, Radio, UserRound } from 'lucide-react';
import { useAuth } from '../hooks/AuthContext';

const items = [
  { to: '/tech', label: 'Dashboard', icon: Home },
  { to: '/tech/requests', label: 'Requests', icon: Radio },
  { to: '/tech/active', label: 'Active Job', icon: Briefcase },
  { to: '/tech/history', label: 'History', icon: Clock },
  { to: '/tech/earnings', label: 'Earnings', icon: IndianRupee },
  { to: '/tech/profile', label: 'Profile', icon: UserRound },
];

const mobile = [
  { to: '/tech', label: 'Home', icon: Home },
  { to: '/tech/requests', label: 'Requests', icon: Radio },
  { to: '/tech/active', label: 'Active', icon: Briefcase },
  { to: '/tech/history', label: 'History', icon: Clock },
  { to: '/tech/profile', label: 'Profile', icon: UserRound },
];

export default function TechnicianLayout() {
  const { logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="min-h-svh bg-bg">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white p-5 lg:block">
        <div className="font-extrabold text-brand">FixMate Tech</div>
        <nav className="mt-8 space-y-1">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/tech'}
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
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-white px-4 py-3 font-extrabold text-brand lg:hidden">FixMate Tech</header>
        <main className="mx-auto max-w-5xl px-4 py-6 pb-24 lg:pb-10">
          <Outlet />
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-white py-2 lg:hidden">
        {mobile.map((i) => (
          <NavLink key={i.to} to={i.to} end={i.to === '/tech'} className={({ isActive }) => `flex flex-col items-center gap-1 text-[11px] ${isActive ? 'text-brand' : 'text-muted'}`}>
            <i.icon size={18} />
            {i.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

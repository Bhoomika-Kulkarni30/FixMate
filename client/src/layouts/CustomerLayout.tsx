import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  FileText,
  Home,
  LogOut,
  Shield,
  UserRound,
  Wrench,
  ClipboardList,
} from 'lucide-react';
import { useAuth } from '../hooks/AuthContext';
import { Avatar } from './ui';

const customer = [
  { to: '/app', label: 'Dashboard', icon: Home },
  { to: '/app/book', label: 'Book Service', icon: Wrench },
  { to: '/app/activity', label: 'My Services', icon: ClipboardList },
  { to: '/app/warranties', label: 'Warranties', icon: Shield },
  { to: '/app/documents', label: 'Documents', icon: FileText },
  { to: '/app/notifications', label: 'Notifications', icon: Bell },
  { to: '/app/profile', label: 'Profile', icon: UserRound },
];

const mobile = [
  { to: '/app', label: 'Home', icon: Home },
  { to: '/app/book', label: 'Services', icon: Wrench },
  { to: '/app/warranties', label: 'Warranties', icon: Shield },
  { to: '/app/activity', label: 'Activity', icon: ClipboardList },
  { to: '/app/profile', label: 'Profile', icon: UserRound },
];

export default function CustomerLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="min-h-svh bg-bg">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-white p-5 lg:block">
        <div className="flex items-center gap-2 font-extrabold text-brand">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">F</span>
          FixMate
        </div>
        <nav className="mt-8 space-y-1">
          {customer.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/app'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-bg'}`
              }
            >
              <i.icon size={18} />
              {i.label}
            </NavLink>
          ))}
        </nav>
        <button
          className="mt-8 flex items-center gap-2 px-3 text-sm text-muted"
          onClick={() => {
            logout();
            nav('/');
          }}
        >
          <LogOut size={16} /> Sign out
        </button>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <span className="font-extrabold text-brand">FixMate</span>
          <Avatar name={user?.name || 'U'} />
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6 pb-24 lg:pb-10">
          <Outlet />
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-white px-1 py-2 lg:hidden">
        {mobile.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            end={i.to === '/app'}
            className={({ isActive }) => `flex flex-col items-center gap-1 text-[11px] ${isActive ? 'text-brand' : 'text-muted'}`}
          >
            <i.icon size={18} />
            {i.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

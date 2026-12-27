
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LogOut,
  ShieldCheck,
  Users,
  Home,
  ClipboardList,
  MessageSquare,
  Wrench,
  BarChart3,
  Settings,
} from 'lucide-react';

import { useAuth } from '../hooks/AuthContext';

const items = [
  {
    to: '/admin',
    label: 'Dashboard',
    icon: Home,
    end: true,
  },
  {
    to: '/admin/technicians',
    label: 'Technician Verification',
    icon: ShieldCheck,
  },
  {
    to: '/admin/users',
    label: 'Users',
    icon: Users,
  },
  {
    to: '/admin/requests',
    label: 'Service Requests',
    icon: ClipboardList,
  },
  {
    to: '/admin/complaints',
    label: 'Complaints',
    icon: MessageSquare,
  },
  {
    to: '/admin/services',
    label: 'Services',
    icon: Wrench,
  },
  {
    to: '/admin/analytics',
    label: 'Analytics',
    icon: BarChart3,
  },
  {
    to: '/admin/settings',
    label: 'Settings',
    icon: Settings,
  },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const nav = useNavigate();

  function handleLogout() {
    logout();
    nav('/');
  }

  return (
    <div
      className="landing-page admin-layout"
      style={{ '--role-color': '#8B5CF6' }}
    >
      <aside className="request-card">
        <div className="brand">
          FixMate Admin
        </div>

        <nav className="content-section" aria-label="Admin navigation">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? 'service-card' : 'feature-card'
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <button
          type="button"
          className="service-card"
          onClick={handleLogout}
        >
          <LogOut size={16} />
          Sign out
        </button>
      </aside>

      <div>
        <header className="landing-header">
          <div className="header-actions">
            <span className="hero-label">
              Admin Panel
            </span>
          </div>
        </header>

        <main className="content-section">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

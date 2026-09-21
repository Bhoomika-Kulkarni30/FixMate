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
    <div className="landing-page">
      <aside className="request-card">
        <div className="brand">
          FixMate Admin
        </div>

        <nav className="content-section">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/admin'}
              className={({ isActive }) =>
                isActive ? 'service-card' : 'feature-card'
              }
            >
              <i.icon size={18} />
              {i.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="service-card"
          onClick={() => {
            logout();
            nav('/');
          }}
        >
          <LogOut size={16} /> Sign out
        </button>
      </aside>

      <div>
        <header className="landing-header">
          <div className="header-actions">
            {items.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                className={({ isActive }) =>
                  isActive ? 'hero-label' : 'testimonial-author'
                }
              >
                {i.label}
              </NavLink>
            ))}
          </div>
        </header>

        <main className="content-section">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck, Users } from 'lucide-react';
import { useAuth } from '../hooks/AuthContext';

const items = [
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
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const nav = useNavigate();

  function handleLogout() {
    logout();
    nav('/');
  }

  return (
    <div className="landing-page">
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
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'hero-label' : 'testimonial-author'
                }
              >
                {item.label}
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

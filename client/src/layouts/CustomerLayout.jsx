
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
import { Avatar } from '../components/ui';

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

  function handleLogout() {
    logout();
    nav('/');
  }

  return (
    <div
      className="landing-page customer-layout"
      style={{ '--role-color': '#0D9488' }}
    >
      <aside className="request-card">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FixMate</span>
        </div>

        <nav className="content-section" aria-label="Customer navigation">
          {customer.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/app'}
                className={({ isActive }) =>
                  isActive ? 'service-card' : 'feature-card'
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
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
          <span>Sign out</span>
        </button>
      </aside>

      <div>
        <header className="landing-header">
          <span className="brand">FixMate</span>
          <Avatar name={user?.name || 'U'} />
        </header>

        <main className="content-section">
          <Outlet />
        </main>
      </div>

      <nav className="safety-grid" aria-label="Mobile navigation">
        {mobile.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/app'}
              className={({ isActive }) =>
                isActive ? 'hero-label' : 'testimonial-author'
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

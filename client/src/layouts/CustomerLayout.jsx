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

  return (
    <div className="landing-page">
      <aside className="request-card">
        <div className="brand">
          <span className="brand-icon">F</span>
          FixMate
        </div>

        <nav className="content-section">
          {customer.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/app'}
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
          <LogOut size={16} />
          Sign out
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

      <nav className="safety-grid">
        {mobile.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            end={i.to === '/app'}
            className={({ isActive }) =>
              isActive ? 'hero-label' : 'testimonial-author'
            }
          >
            <i.icon size={18} />
            {i.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
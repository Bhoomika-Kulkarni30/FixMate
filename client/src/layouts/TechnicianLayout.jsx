
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Clock,
  Home,
  IndianRupee,
  LogOut,
  Radio,
  UserRound
} from 'lucide-react';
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
    <div className="tech-layout">
      <aside className="tech-sidebar">
        <div className="tech-sidebar-brand">
          FixMate Tech
        </div>

        <nav className="tech-sidebar-nav">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/tech'}
              className={({ isActive }) =>
                `tech-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <i.icon size={18} />
              {i.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="tech-signout"
          onClick={() => {
            logout();
            nav('/');
          }}
        >
          <LogOut size={16} />
          Sign out
        </button>
      </aside>

      <div className="tech-main">
        <header className="tech-mobile-header">
          <span>FixMate Tech</span>
        </header>

        <main className="tech-content">
          <Outlet />
        </main>
      </div>

      <nav className="tech-mobile-nav">
        {mobile.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            end={i.to === '/tech'}
            className={({ isActive }) =>
              `tech-mobile-link ${isActive ? 'active' : ''}`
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

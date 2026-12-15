
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Clock,
  Home,
  IndianRupee,
  LogOut,
  Radio,
  UserRound,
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

  function handleLogout() {
    logout();
    nav('/');
  }

  return (
    <div className="tech-layout">
      <aside className="tech-sidebar">
        <div className="tech-sidebar-brand">
          FixMate Tech
        </div>

        <nav
          className="tech-sidebar-nav"
          aria-label="Technician navigation"
        >
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/tech'}
                className={({ isActive }) =>
                  `tech-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} aria-hidden="true" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <button
          type="button"
          className="tech-signout"
          onClick={handleLogout}
        >
          <LogOut size={16} aria-hidden="true" />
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

      <nav
        className="tech-mobile-nav"
        aria-label="Mobile technician navigation"
      >
        {mobile.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/tech'}
              className={({ isActive }) =>
                `tech-mobile-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';

import { AuthProvider } from './hooks/AuthContext';
import { ToastProvider } from './hooks/ToastContext';

import Landing from './pages/Landing';
import Login from './pages/Login';
import RegisterCustomer from './pages/RegisterCustomer';

import RegisterTechnician from './pages/RegisterTechnician';
import TechnicianRequests from './pages/technician/TechnicianRequests';
import TechnicianActiveJob from './pages/technician/TechnicianActiveJob';

import Protected from './layouts/Protected';
import CustomerLayout from './layouts/CustomerLayout';
import TechnicianLayout from './layouts/TechnicianLayout';

import AdminLayout from './layouts/AdminLayout';
import TechnicianVerification from './pages/admin/TechnicianVerification';

import './App.css';

// Customer pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import BookService from './pages/customer/BookService';
import MyServices from './pages/customer/MyServices';
import Warranties from './pages/customer/Warranties';
import Documents from './pages/customer/Documents';
import Notifications from './pages/customer/Notifications';
import CustomerProfile from './pages/customer/Profile';

function DashboardHome({ role }) {
  const title =
    role === 'customer'
      ? 'Customer Dashboard'
      : role === 'technician'
        ? 'Technician Dashboard'
        : 'Admin Dashboard';

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">FIXMATE</p>
          <h1>{title}</h1>

          <p className="muted">
            The core workspace is ready. More modules can be connected to the
            existing API.
          </p>
        </div>

        {role === 'customer' && (
          <Link className="ui-btn ui-btn-primary" to="/app/book">
            Book a service
          </Link>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Active</span>
          <strong>0</strong>
          <small>Service requests</small>
        </div>

        <div className="stat-card">
          <span>Products</span>
          <strong>0</strong>
          <small>Warranty records</small>
        </div>

        <div className="stat-card">
          <span>Documents</span>
          <strong>0</strong>
          <small>Stored documents</small>
        </div>
      </div>

      <div className="ui-card">
        <h2>Quick start</h2>

        <p className="muted">
          Use the navigation to explore the application. The backend API is
          configured under <code>/api</code>.
        </p>
      </div>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="ui-card">
      <p className="eyebrow">FIXMATE</p>
      <h1>{title}</h1>

      <p className="muted">
        This module is present in the project structure and ready to be
        connected to the API.
      </p>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>

      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterCustomer />} />
      <Route
        path="/register/technician"
        element={<RegisterTechnician />}
      />

      {/* CUSTOMER */}
      <Route element={<Protected roles={['customer']} />}>
        <Route path="/app" element={<CustomerLayout />}>

          <Route
            index
            element={<CustomerDashboard />}
          />

          <Route
            path="book"
            element={<BookService />}
          />

          <Route
            path="activity"
            element={<MyServices />}
          />

          <Route
            path="warranties"
            element={<Warranties />}
          />

          <Route
            path="documents"
            element={<Documents />}
          />

          <Route
            path="notifications"
            element={<Notifications />}
          />

          <Route
            path="profile"
            element={<CustomerProfile />}
          />

        </Route>
      </Route>

      {/* TECHNICIAN */}
      <Route element={<Protected roles={['technician']} />}>
  <Route path="/tech" element={<TechnicianLayout />}>

    <Route
      index
      element={<DashboardHome role="technician" />}
    />

    <Route
      path="requests"
      element={<TechnicianRequests />}
    />

    <Route
      path="active"
      element={<TechnicianActiveJob />}
    />

    <Route
      path="history"
      element={<Placeholder title="Service History" />}
    />

    <Route
      path="earnings"
      element={<Placeholder title="Earnings" />}
    />

    <Route
      path="profile"
      element={<Placeholder title="Profile" />}
    />

  </Route>
</Route>

      {/* ADMIN */}
<Route element={<Protected roles={['admin']} />}>
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<DashboardHome role="admin" />} />

    <Route
      path="technicians"
      element={<TechnicianVerification />}
    />

    <Route
      path="users"
      element={<Placeholder title="Users" />}
    />

    <Route
      path="requests"
      element={<Placeholder title="Service Requests" />}
    />

    <Route
      path="complaints"
      element={<Placeholder title="Complaints" />}
    />

    <Route
      path="services"
      element={<Placeholder title="Services" />}
    />

    <Route
      path="analytics"
      element={<Placeholder title="Analytics" />}
    />

    <Route
      path="settings"
      element={<Placeholder title="Settings" />}
    />
  </Route>
</Route>

      {/* Unknown route */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
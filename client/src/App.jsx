
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './hooks/AuthContext';
import { ToastProvider } from './hooks/ToastContext';

import Landing from './pages/Landing';
import Login from './pages/Login';
import RegisterCustomer from './pages/RegisterCustomer';
import RegisterTechnician from './pages/RegisterTechnician';

// Technician pages
import TechnicianDashboard from './pages/technician/TechnicianDashboard';
import TechnicianRequests from './pages/technician/TechnicianRequests';
import TechnicianActiveJob from './pages/technician/TechnicianActiveJob';
import TechnicianHistory from './pages/technician/TechnicianHistory';
import TechnicianEarnings from './pages/technician/TechnicianEarnings';
import TechnicianProfile from './pages/technician/TechnicianProfile';

// Layouts
import Protected from './layouts/Protected';
import CustomerLayout from './layouts/CustomerLayout';
import TechnicianLayout from './layouts/TechnicianLayout';
import AdminLayout from './layouts/AdminLayout';

// Admin pages
import DashboardHome from './pages/admin/DashboardHome';
import TechnicianVerification from './pages/admin/TechnicianVerification';
import Users from './pages/admin/Users';
import ServiceRequests from './pages/admin/ServiceRequests';
import Complaints from './pages/admin/Complaints';
import Services from './pages/admin/Services';
import Analytics from './pages/admin/Analytics';
import Settings from './pages/admin/Settings';

// Customer pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import BookService from './pages/customer/BookService';
import MyServices from './pages/customer/MyServices';
import Warranties from './pages/customer/Warranties';
import Documents from './pages/customer/Documents';
import Notifications from './pages/customer/Notifications';
import CustomerProfile from './pages/customer/Profile';

import './App.css';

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
          <Route index element={<CustomerDashboard />} />
          <Route path="book" element={<BookService />} />
          <Route path="activity" element={<MyServices />} />
          <Route path="warranties" element={<Warranties />} />
          <Route path="documents" element={<Documents />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<CustomerProfile />} />
        </Route>
      </Route>

      {/* TECHNICIAN */}
      <Route element={<Protected roles={['technician']} />}>
        <Route path="/tech" element={<TechnicianLayout />}>
          <Route index element={<TechnicianDashboard />} />
          <Route path="requests" element={<TechnicianRequests />} />
          <Route path="active" element={<TechnicianActiveJob />} />
          <Route path="history" element={<TechnicianHistory />} />
          <Route path="earnings" element={<TechnicianEarnings />} />
          <Route path="profile" element={<TechnicianProfile />} />
        </Route>
      </Route>

      {/* ADMIN */}
      <Route element={<Protected roles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardHome />} />

          <Route
            path="technicians"
            element={<TechnicianVerification />}
          />

          <Route path="users" element={<Users />} />

          <Route
            path="requests"
            element={<ServiceRequests />}
          />

          <Route
            path="complaints"
            element={<Complaints />}
          />

          <Route
            path="services"
            element={<Services />}
          />

          <Route
            path="analytics"
            element={<Analytics />}
          />

          <Route
            path="settings"
            element={<Settings />}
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

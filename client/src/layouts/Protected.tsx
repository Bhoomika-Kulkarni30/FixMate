import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import type { Role } from '../types';
import { LoadingSkeleton } from '../components/ui';

export default function Protected({ roles }: { roles: Role[] }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8"><LoadingSkeleton className="h-40" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) {
    const dest = user.role === 'admin' ? '/admin' : user.role === 'technician' ? '/tech' : '/app';
    return <Navigate to={dest} replace />;
  }
  return <Outlet />;
}

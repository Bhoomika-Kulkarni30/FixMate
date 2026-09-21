import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { LoadingSkeleton } from '../components/ui';

export default function Protected({ roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="content-section">
        <LoadingSkeleton />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (!roles.includes(user.role)) {
    const dest =
      user.role === 'admin'
        ? '/admin'
        : user.role === 'technician'
          ? '/tech'
          : '/app';

    return <Navigate to={dest} replace />;
  }

  return <Outlet />;
}
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function CustomerDashboard() {
  const [stats, setStats] = useState({
    activeServices: 0,
    warranties: 0,
    documents: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [requestsRes, warrantiesRes, documentsRes] = await Promise.all([
          api.get('/service-requests'),
          api.get('/documents'),
          api.get('/history'),
        ]);

        const requests = requestsRes.data?.data || requestsRes.data || [];
        const documents = documentsRes.data?.data || documentsRes.data || [];
        const history = warrantiesRes.data?.data || warrantiesRes.data || [];

        setStats({
          activeServices: Array.isArray(requests)
            ? requests.filter(
                (item) =>
                  !['completed', 'cancelled', 'rejected'].includes(
                    item.status
                  )
              ).length
            : 0,

          warranties: Array.isArray(history) ? history.length : 0,

          documents: Array.isArray(documents) ? documents.length : 0,
        });
      } catch (error) {
        console.error('Failed to load customer dashboard:', error);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">FIXMATE</p>

          <h1>Customer Dashboard</h1>

          <p className="muted">
            Manage your services, bookings and documents.
          </p>
        </div>

        <Link to="/app/book" className="ui-btn ui-btn-primary">
          Book a Service
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Active Services</span>

          <strong>
            {loading ? '...' : stats.activeServices}
          </strong>

          <small>Current requests</small>
        </div>

        <div className="stat-card">
          <span>Warranties</span>

          <strong>
            {loading ? '...' : stats.warranties}
          </strong>

          <small>Active warranties</small>
        </div>

        <div className="stat-card">
          <span>Documents</span>

          <strong>
            {loading ? '...' : stats.documents}
          </strong>

          <small>Stored documents</small>
        </div>
      </div>

      <div className="ui-card">
        <h2>Quick Start</h2>

        <p className="muted">
          Book a technician, track your services and manage your
          FixMate account from here.
        </p>

        <div className="quick-actions">
          <Link to="/app/book" className="ui-btn ui-btn-primary">
            Book a Technician
          </Link>

          <Link to="/app/activity" className="ui-btn ui-btn-ghost">
            View My Services
          </Link>

          <Link to="/app/documents" className="ui-btn ui-btn-ghost">
            View Documents
          </Link>
        </div>
      </div>
    </div>
  );
}
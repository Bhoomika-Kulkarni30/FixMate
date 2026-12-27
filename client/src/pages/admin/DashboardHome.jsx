
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function DashboardHome() {
  const [stats, setStats] = useState({
    customers: 0,
    technicians: 0,
    pending: 0,
    active: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadStats(showRefreshing = false) {
    try {
      setError('');

      if (showRefreshing) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const res = await api.get('/admin/stats');

      setStats(res.data?.data || res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load dashboard statistics.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  const statCards = [
    {
      label: 'Total Customers',
      value: stats.customers,
      description: 'Registered customer accounts',
    },
    {
      label: 'Total Technicians',
      value: stats.technicians,
      description: 'Registered technician accounts',
    },
    {
      label: 'Pending Verification',
      value: stats.pending,
      description: 'Technicians awaiting approval',
    },
    {
      label: 'Active Requests',
      value: stats.active,
      description: 'Currently ongoing service requests',
    },
    {
      label: 'Completed Requests',
      value: stats.completed,
      description: 'Successfully completed services',
    },
  ];

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Admin Dashboard</h1>
          <p className="muted">
            Monitor users, technicians and service activity across FixMate.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadStats(true)}
          disabled={loading || refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div
          className="ui-card"
          style={{
            padding: '14px',
            marginBottom: '20px',
            color: '#dc2626',
          }}
        >
          {error}

          <button
            type="button"
            className="ui-btn ui-btn-ghost"
            onClick={() => loadStats()}
            style={{ marginLeft: '12px' }}
          >
            Retry
          </button>
        </div>
      )}

      <div className="stats-grid">
        {statCards.map((card) => (
          <div className="stat-card" key={card.label}>
            <p className="muted">{card.label}</p>

            <h2>
              {loading ? '...' : card.value ?? 0}
            </h2>

            <p className="muted">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      <section
        className="ui-card"
        style={{ marginTop: '24px', padding: '22px' }}
      >
        <h2>Platform Overview</h2>

        <p className="muted">
          Use the Admin navigation to manage technician verification,
          registered users, service requests, complaints and service
          categories.
        </p>
      </section>
    </div>
  );
}

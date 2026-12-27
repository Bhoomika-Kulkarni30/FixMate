
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Analytics() {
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

  async function loadAnalytics(isRefresh = false) {
    try {
      setError('');

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const res = await api.get('/admin/stats');
      const data = res.data?.data ?? res.data;

      setStats(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load analytics.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  const cards = [
    {
      label: 'Total Customers',
      value: stats.customers,
      description: 'Registered customers',
    },
    {
      label: 'Total Technicians',
      value: stats.technicians,
      description: 'Registered technicians',
    },
    {
      label: 'Pending Verification',
      value: stats.pending,
      description: 'Awaiting admin approval',
    },
    {
      label: 'Active Requests',
      value: stats.active,
      description: 'Ongoing service requests',
    },
    {
      label: 'Completed Requests',
      value: stats.completed,
      description: 'Successfully completed',
    },
  ];

  const totalRequests = stats.active + stats.completed;

  const completedPercentage = totalRequests > 0
    ? Math.round((stats.completed / totalRequests) * 100)
    : 0;

  const activePercentage = totalRequests > 0
    ? Math.round((stats.active / totalRequests) * 100)
    : 0;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Analytics</h1>
          <p className="muted">
            View FixMate platform statistics and service activity.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadAnalytics(true)}
          disabled={loading || refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div
          className="admin-card"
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
            onClick={() => loadAnalytics()}
            style={{ marginLeft: '10px' }}
          >
            Retry
          </button>
        </div>
      )}

      <div className="stats-grid">
        {cards.map((card) => (
          <div className="stat-card" key={card.label}>
            <p className="muted">{card.label}</p>

            <h2>
              {loading ? '...' : card.value ?? 0}
            </h2>

            <p className="muted">{card.description}</p>
          </div>
        ))}
      </div>

      <div
        className="admin-card"
        style={{ marginTop: '24px', padding: '22px' }}
      >
        <h2>Service Request Overview</h2>

        {loading ? (
          <p className="muted">Loading statistics...</p>
        ) : (
          <>
            <div style={{ marginTop: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}
              >
                <strong>Completed Requests</strong>
                <strong>{completedPercentage}%</strong>
              </div>

              <div
                style={{
                  height: '12px',
                  background: '#e5e7eb',
                  borderRadius: '20px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${completedPercentage}%`,
                    background: '#16a34a',
                    borderRadius: '20px',
                  }}
                />
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}
              >
                <strong>Active Requests</strong>
                <strong>{activePercentage}%</strong>
              </div>

              <div
                style={{
                  height: '12px',
                  background: '#e5e7eb',
                  borderRadius: '20px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${activePercentage}%`,
                    background: '#2563eb',
                    borderRadius: '20px',
                  }}
                />
              </div>
            </div>

            <p className="muted" style={{ marginTop: '20px' }}>
              Total active and completed requests: {totalRequests}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

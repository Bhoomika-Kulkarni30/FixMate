
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianEarnings() {
  const [earnings, setEarnings] = useState({
    todayJobs: 0,
    todayAmount: 0,
    totalJobs: 0,
    totalPaid: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadEarnings(showLoading = false) {
    if (showLoading) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    setError('');

    try {
      const res = await api.get('/history/earnings');
      const data = res.data?.data ?? res.data;

      setEarnings({
        todayJobs: Number(data?.todayJobs) || 0,
        todayAmount: Number(data?.todayAmount) || 0,
        totalJobs: Number(data?.totalJobs) || 0,
        totalPaid: Number(data?.totalPaid) || 0,
      });
    } catch (err) {
      console.error('Unable to load earnings:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load earnings. Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadEarnings(true);
  }, []);

  function formatAmount(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
  }

  const earningStats = [
    {
      title: "Today's Completed Jobs",
      value: earnings.todayJobs,
      description: 'Services completed today',
    },
    {
      title: "Today's Job Value",
      value: formatAmount(earnings.todayAmount),
      description: 'Recorded value of jobs completed today',
    },
    {
      title: 'Total Completed Jobs',
      value: earnings.totalJobs,
      description: 'All completed services',
    },
    {
      title: 'Total Payments Received',
      value: formatAmount(earnings.totalPaid),
      description: 'Payments marked as paid',
    },
  ];

  if (loading) {
    return (
      <div className="dashboard">
        <p className="eyebrow">FINANCIAL OVERVIEW</p>
        <h1>My Earnings</h1>
        <p className="muted">Loading your earnings...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">FINANCIAL OVERVIEW</p>
          <h1>My Earnings</h1>
          <p className="muted">
            Track your completed services and payment summary.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadEarnings()}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh Earnings'}
        </button>
      </div>

      {error && (
        <div className="ui-card" role="alert" style={{ marginBottom: '20px' }}>
          <p style={{ color: 'var(--danger)' }}>{error}</p>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadEarnings()}
            disabled={refreshing}
          >
            Try Again
          </button>
        </div>
      )}

      <div className="stats-grid">
        {earningStats.map((item) => (
          <div
            className="stat-card"
            key={item.title}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '9px',
              minHeight: '135px',
            }}
          >
            <span>{item.title}</span>

            <strong
              style={{
                display: 'block',
                fontSize: '27px',
                lineHeight: 1.3,
                overflowWrap: 'anywhere',
              }}
            >
              {item.value}
            </strong>

            <small style={{ lineHeight: 1.5 }}>
              {item.description}
            </small>
          </div>
        ))}
      </div>

      <div className="ui-card" style={{ marginTop: '22px' }}>
        <h2>Payment Summary</h2>

        <p className="muted">
          Your completed job values and received payments are shown separately.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            borderTop: '1px solid var(--line)',
            paddingTop: '18px',
            marginTop: '18px',
          }}
        >
          <div>
            <strong>Total Payments Received</strong>
            <p className="muted" style={{ margin: '5px 0 0' }}>
              Payments recorded with paid status
            </p>
          </div>

          <strong
            style={{
              fontSize: '24px',
              color: 'var(--success)',
            }}
          >
            {formatAmount(earnings.totalPaid)}
          </strong>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            borderTop: '1px solid var(--line)',
            paddingTop: '18px',
            marginTop: '18px',
          }}
        >
          <div>
            <strong>Total Completed Services</strong>
            <p className="muted" style={{ margin: '5px 0 0' }}>
              Successfully completed jobs
            </p>
          </div>

          <strong style={{ fontSize: '24px' }}>
            {earnings.totalJobs}
          </strong>
        </div>
      </div>
    </div>
  );
}

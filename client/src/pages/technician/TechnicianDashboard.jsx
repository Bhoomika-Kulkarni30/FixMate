
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function TechnicianDashboard() {
  const [activeJobs, setActiveJobs] = useState([]);
  const [requests, setRequests] = useState([]);
  const [earnings, setEarnings] = useState({
    todayJobs: 0,
    todayAmount: 0,
    totalJobs: 0,
    totalPaid: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadDashboard(showLoading = false) {
    if (showLoading) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    setError('');

    try {
      const results = await Promise.allSettled([
        api.get('/service-requests?scope=active'),
        api.get('/service-requests/incoming'),
        api.get('/history/earnings'),
      ]);

      const activeResult = results[0];
      const requestResult = results[1];
      const earningsResult = results[2];

      let failedRequests = 0;

      if (activeResult.status === 'fulfilled') {
        const data =
          activeResult.value.data?.data ??
          activeResult.value.data;

        setActiveJobs(Array.isArray(data) ? data : []);
      } else {
        failedRequests += 1;
      }

      if (requestResult.status === 'fulfilled') {
        const data =
          requestResult.value.data?.data ??
          requestResult.value.data;

        setRequests(Array.isArray(data) ? data : []);
      } else {
        failedRequests += 1;
      }

      if (earningsResult.status === 'fulfilled') {
        const data =
          earningsResult.value.data?.data ??
          earningsResult.value.data ??
          {};

        setEarnings({
          todayJobs: Number(data.todayJobs) || 0,
          todayAmount: Number(data.todayAmount) || 0,
          totalJobs: Number(data.totalJobs) || 0,
          totalPaid: Number(data.totalPaid) || 0,
        });
      } else {
        failedRequests += 1;
      }

      if (failedRequests === 3) {
        setError('Unable to load dashboard data. Please try again.');
      } else if (failedRequests > 0) {
        setError('Some dashboard information could not be loaded. Please refresh.');
      }
    } catch (err) {
      console.error('Dashboard loading error:', err);
      setError('Unable to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadDashboard(true);
  }, []);

  function formatAmount(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  const statItems = [
    {
      title: 'Active Jobs',
      value: activeJobs.length,
      description: 'Currently assigned to you',
    },
    {
      title: 'New Requests',
      value: requests.length,
      description: 'Available service requests',
    },
    {
      title: 'Completed Today',
      value: earnings.todayJobs,
      description: 'Jobs completed today',
    },
    {
      title: 'Total Completed',
      value: earnings.totalJobs,
      description: 'All completed jobs',
    },
    {
      title: "Today's Job Amount",
      value: formatAmount(earnings.todayAmount),
      description: 'Value of jobs completed today',
    },
    {
      title: 'Total Paid',
      value: formatAmount(earnings.totalPaid),
      description: 'Payments marked as paid',
    },
  ];

  if (loading) {
    return (
      <div className="dashboard">
        <p className="eyebrow">FIXMATE TECHNICIAN</p>
        <h1>Technician Dashboard</h1>
        <p className="muted">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">FIXMATE TECHNICIAN</p>
          <h1>Technician Dashboard</h1>
          <p className="muted">
            Manage your service requests, jobs and earnings.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadDashboard()}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh Dashboard'}
        </button>
      </div>

      {error && (
        <div className="ui-card" role="alert" style={{ marginBottom: '20px' }}>
          <p className="muted">{error}</p>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadDashboard()}
            disabled={refreshing}
          >
            Try Again
          </button>
        </div>
      )}

      <div className="stats-grid">
        {statItems.map((item) => (
          <div
            className="stat-card"
            key={item.title}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '8px',
              minHeight: '125px',
            }}
          >
            <span>{item.title}</span>

            <strong
              style={{
                display: 'block',
                fontSize: '28px',
                lineHeight: 1.3,
                overflowWrap: 'anywhere',
              }}
            >
              {item.value}
            </strong>

            <small style={{ display: 'block', lineHeight: 1.5 }}>
              {item.description}
            </small>
          </div>
        ))}
      </div>

      <div className="ui-card" style={{ marginTop: '22px' }}>
        <h2>Quick Actions</h2>

        <p className="muted">
          Access the main sections of your technician workspace.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: '18px',
          }}
        >
          <Link to="/tech/requests" className="ui-btn ui-btn-primary">
            View Requests
          </Link>

          <Link to="/tech/active" className="ui-btn ui-btn-ghost">
            Active Jobs
          </Link>

          <Link to="/tech/history" className="ui-btn ui-btn-ghost">
            Service History
          </Link>

          <Link to="/tech/earnings" className="ui-btn ui-btn-ghost">
            View Earnings
          </Link>
        </div>
      </div>

      <div className="ui-card" style={{ marginTop: '18px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div>
            <h2>Active Job Overview</h2>
            <p className="muted">
              A quick look at your currently assigned jobs.
            </p>
          </div>

          {activeJobs.length > 0 && (
            <Link to="/tech/active" className="ui-btn ui-btn-ghost">
              View All
            </Link>
          )}
        </div>

        {activeJobs.length === 0 ? (
          <p className="muted">
            You currently have no active jobs. Accepted requests will appear here.
          </p>
        ) : (
          activeJobs.slice(0, 3).map((job) => (
            <div
              key={job._id}
              style={{
                padding: '14px 0',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <strong>{job.problem || job.category || 'Service Request'}</strong>

                <p className="muted" style={{ margin: '5px 0 0' }}>
                  Customer: {job.customer?.name || 'Not available'}
                </p>
              </div>

              <span
                style={{
                  padding: '6px 10px',
                  borderRadius: '20px',
                  background: 'var(--brand-soft)',
                  color: 'var(--brand)',
                  fontSize: '13px',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                }}
              >
                {job.status?.replaceAll('_', ' ') || 'Unknown'}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

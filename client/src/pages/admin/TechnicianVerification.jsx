
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianVerification() {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [processing, setProcessing] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadTechnicians(showRefreshing = false) {
    try {
      if (showRefreshing) {
        setRefreshing(true);
      }

      setError('');
      setMessage('');

      const res = await api.get('/admin/technicians/pending');
      const data = res.data?.data ?? res.data;

      setTechnicians(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load technician applications. Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadTechnicians();
  }, []);

  async function verifyTechnician(id, status) {
    if (processing[id]) return;

    setProcessing((prev) => ({
      ...prev,
      [id]: true,
    }));

    setError('');
    setMessage('');

    try {
      await api.patch(`/admin/technicians/${id}/verify`, {
        status,
      });

      setTechnicians((prev) =>
        prev.filter((tech) => tech._id !== id)
      );

      setMessage(
        status === 'verified'
          ? 'Technician approved successfully.'
          : 'Technician application rejected.'
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Verification failed. Please try again.'
      );
    } finally {
      setProcessing((prev) => ({
        ...prev,
        [id]: false,
      }));
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <div className="ui-card">
          <p className="muted">
            Loading technician applications...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">ADMIN MANAGEMENT</p>

          <h1>Technician Verification</h1>

          <p className="muted">
            Review technician applications before they can accept jobs.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadTechnicians(true)}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div className="ui-card" style={{ marginBottom: 20 }}>
          <p style={{ color: 'var(--danger)', margin: 0 }}>
            {error}
          </p>
        </div>
      )}

      {message && (
        <div className="ui-card" style={{ marginBottom: 20 }}>
          <p style={{ color: 'var(--success)', margin: 0 }}>
            {message}
          </p>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <span>Pending Applications</span>
          <strong style={{ display: 'block', marginTop: 8 }}>
            {technicians.length}
          </strong>
          <small style={{ display: 'block', marginTop: 6 }}>
            Awaiting admin review
          </small>
        </div>
      </div>

      {technicians.length === 0 ? (
        <div className="ui-card">
          <h2>No pending technicians</h2>

          <p className="muted">
            There are currently no technician applications waiting for approval.
          </p>

          <button
            type="button"
            className="ui-btn ui-btn-ghost"
            style={{ marginTop: 12 }}
            onClick={() => loadTechnicians(true)}
            disabled={refreshing}
          >
            {refreshing ? 'Refreshing...' : 'Check Again'}
          </button>
        </div>
      ) : (
        <div className="stats-grid">
          {technicians.map((tech) => (
            <div className="ui-card" key={tech._id}>
              <p className="eyebrow">
                TECHNICIAN APPLICATION
              </p>

              <h2 style={{ marginTop: 8 }}>
                {tech.user?.name || 'Unknown Technician'}
              </h2>

              <p>
                <strong>Email:</strong>{' '}
                {tech.user?.email || 'Not provided'}
              </p>

              <p>
                <strong>Phone:</strong>{' '}
                {tech.user?.phone || 'Not provided'}
              </p>

              <div style={{ marginTop: 14 }}>
                <strong>Services</strong>

                {Array.isArray(tech.services) &&
                tech.services.length > 0 ? (
                  <p className="muted" style={{ marginTop: 6 }}>
                    {tech.services.join(', ')}
                  </p>
                ) : (
                  <p className="muted" style={{ marginTop: 6 }}>
                    No services provided.
                  </p>
                )}
              </div>

              <p style={{ marginTop: 14 }}>
                <strong>Status:</strong>{' '}
                <span style={{ color: 'var(--warning)' }}>
                  Pending verification
                </span>
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <button
                  type="button"
                  className="ui-btn ui-btn-primary"
                  disabled={!!processing[tech._id]}
                  onClick={() =>
                    verifyTechnician(tech._id, 'verified')
                  }
                >
                  {processing[tech._id] === true
                    ? 'Processing...'
                    : 'Approve'}
                </button>

                <button
                  type="button"
                  className="ui-btn"
                  disabled={!!processing[tech._id]}
                  onClick={() =>
                    verifyTechnician(tech._id, 'rejected')
                  }
                >
                  {processing[tech._id] === true
                    ? 'Processing...'
                    : 'Reject'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


import { useEffect, useRef, useState } from 'react';
import api from '../../services/api';

export default function TechnicianRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState({});
  const [message, setMessage] = useState('');

  const loadingRef = useRef(false);
  const refreshRef = useRef(false);

  async function loadRequests(showLoading = false) {
    if (loadingRef.current) {
      refreshRef.current = true;
      return;
    }

    loadingRef.current = true;

    if (showLoading) {
      setLoading(true);
    }

    try {
      const res = await api.get('/service-requests/incoming');
      const data = res.data?.data || res.data;

      if (!Array.isArray(data)) {
        throw new Error('Invalid request data received.');
      }

      setRequests(data);
      setError('');
    } catch (err) {
      console.error('Failed to load requests:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load service requests. Please try again.'
      );
    } finally {
      loadingRef.current = false;
      setLoading(false);

      if (refreshRef.current) {
        refreshRef.current = false;
        loadRequests();
      }
    }
  }

  useEffect(() => {
    loadRequests(true);

    const interval = setInterval(() => {
      loadRequests();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  function getLocation(request) {
    const location = request.location;

    if (typeof location === 'string') {
      return location;
    }

    if (location && typeof location === 'object') {
      return [
        location.address,
        location.city,
      ].filter(Boolean).join(', ') || 'Not provided';
    }

    return 'Not provided';
  }

  async function handleRequest(id, action) {
    if (processing[id]) return;

    setMessage('');
    setError('');

    setProcessing((prev) => ({
      ...prev,
      [id]: true,
    }));

    try {
      await api.post(`/service-requests/${id}/${action}`);

      setRequests((prev) =>
        prev.filter((request) => request._id !== id)
      );

      setMessage(
        action === 'accept'
          ? 'Request accepted successfully.'
          : 'Request rejected successfully.'
      );

      await loadRequests();
    } catch (err) {
      console.error(`${action} request error:`, err);

      setError(
        err.response?.data?.message ||
        `Unable to ${action} this request. Please try again.`
      );

      await loadRequests();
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
        <div className="page-header">
          <div>
            <p className="eyebrow">TECHNICIAN</p>
            <h1>Service Requests</h1>
            <p className="muted">Loading available requests...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">TECHNICIAN WORKSPACE</p>
          <h1>Service Requests</h1>
          <p className="muted">
            Review customer requests and choose the jobs you want to accept.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadRequests(true)}
          disabled={loadingRef.current}
        >
          Refresh Requests
        </button>
      </div>

      {error && (
        <div className="ui-card" role="alert" style={{ marginBottom: '18px' }}>
          <p style={{ color: 'var(--danger)', marginTop: 0 }}>{error}</p>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadRequests(true)}
          >
            Try Again
          </button>
        </div>
      )}

      {message && (
        <div className="ui-card" role="status" style={{ marginBottom: '18px' }}>
          <p style={{ color: 'var(--success)', margin: 0 }}>{message}</p>
        </div>
      )}

      <div className="ui-card" style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2 style={{ margin: 0 }}>Available Jobs</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              Requests are refreshed automatically.
            </p>
          </div>

          <strong style={{ color: 'var(--brand)', fontSize: '22px' }}>
            {requests.length}
          </strong>
        </div>
      </div>

      {requests.length === 0 ? (
        <div
          className="ui-card"
          style={{
            padding: '45px 20px',
            textAlign: 'center',
          }}
        >
          <h2>No new requests</h2>
          <p className="muted">
            New customer requests will appear here automatically.
          </p>
          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadRequests(true)}
          >
            Check Again
          </button>
        </div>
      ) : (
        <div
          className="stats-grid"
          style={{
            alignItems: 'stretch',
            gap: '20px',
          }}
        >
          {requests.map((request) => {
            const isProcessing = !!processing[request._id];

            return (
              <div
                className="ui-card"
                key={request._id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                  minWidth: 0,
                  padding: '22px',
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      color: 'var(--brand)',
                      background: 'var(--brand-soft)',
                      padding: '5px 10px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 700,
                      textTransform: 'capitalize',
                    }}
                  >
                    {request.category || 'General Service'}
                  </span>

                  <h2
                    style={{
                      fontSize: '21px',
                      lineHeight: 1.35,
                      margin: '12px 0 5px',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {request.problem || 'Repair Service'}
                  </h2>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gap: '11px',
                    fontSize: '14px',
                  }}
                >
                  <div>
                    <span className="muted">Customer</span>
                    <p style={{ margin: '3px 0 0', fontWeight: 600 }}>
                      {request.customer?.name || 'Customer'}
                    </p>
                  </div>

                  <div>
                    <span className="muted">Location</span>
                    <p style={{ margin: '3px 0 0', fontWeight: 600 }}>
                      {getLocation(request)}
                    </p>
                  </div>

                  {request.distanceKm != null && (
                    <div>
                      <span className="muted">Distance</span>
                      <p style={{ margin: '3px 0 0', fontWeight: 600 }}>
                        {Number(request.distanceKm).toFixed(1)} km
                      </p>
                    </div>
                  )}

                  <div>
                    <span className="muted">Description</span>
                    <p
                      style={{
                        margin: '3px 0 0',
                        lineHeight: 1.6,
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {request.description || 'No additional description provided.'}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                    marginTop: 'auto',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--line)',
                  }}
                >
                  <button
                    type="button"
                    className="ui-btn ui-btn-primary"
                    disabled={isProcessing}
                    onClick={() => handleRequest(request._id, 'accept')}
                  >
                    {isProcessing ? 'Please wait...' : 'Accept Request'}
                  </button>

                  <button
                    type="button"
                    className="ui-btn"
                    disabled={isProcessing}
                    onClick={() => handleRequest(request._id, 'reject')}
                  >
                    {isProcessing ? 'Please wait...' : 'Reject'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

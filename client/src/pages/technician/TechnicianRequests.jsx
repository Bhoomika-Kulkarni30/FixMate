import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadRequests() {
    try {
      const res = await api.get('/service-requests/incoming');
      setRequests(res.data);
    } catch (err) {
      console.error('Failed to load requests:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();

    const interval = setInterval(loadRequests, 5000);

    return () => clearInterval(interval);
  }, []);

async function acceptRequest(id) {
  try {
    const res = await api.post(`/service-requests/${id}/accept`);

    alert('Request accepted successfully');

    // Remove accepted request from incoming list
    setRequests((prev) =>
      prev.filter((request) => request._id !== id)
    );

    console.log('Accepted request:', res.data);
  } catch (err) {
    console.error('Accept request error:', err);
    alert(err.message || 'Unable to accept request');
  }
}

  async function rejectRequest(id) {
    try {
      await api.post(`/service-requests/${id}/reject`);

      loadRequests();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Unable to reject request');
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <h1>Service Requests</h1>
        <p className="muted">Loading requests...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">

      <div className="page-header">
        <div>
          <p className="eyebrow">TECHNICIAN</p>
          <h1>Service Requests</h1>
          <p className="muted">
            New service requests available near you.
          </p>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="ui-card">
          <h2>No new requests</h2>
          <p className="muted">
            New customer requests will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="stats-grid">

          {requests.map((request) => (
            <div className="stat-card" key={request._id}>

              <span>{request.category}</span>

              <strong>{request.problem}</strong>

              <small>
                Customer: {request.customer?.name || 'Customer'}
              </small>

              <small>
                Location: {request.location?.address || 'Not provided'}
              </small>

              <small>
                City: {request.location?.city || 'Not provided'}
              </small>

              {request.distanceKm != null && (
                <small>
                  Distance: {request.distanceKm.toFixed(1)} km
                </small>
              )}

              <small>
                Description: {request.description || 'No description'}
              </small>

              <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>

                <button
                  className="ui-btn ui-btn-primary"
                  onClick={() => acceptRequest(request._id)}
                >
                  Accept
                </button>

                <button
                  className="ui-btn"
                  onClick={() => rejectRequest(request._id)}
                >
                  Reject
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ServiceRequests() {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadRequests(isRefresh = false) {
    try {
      setError('');

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const res = await api.get('/admin/service-requests', {
        params: status ? { status } : {},
      });

      const data = res.data?.data ?? res.data;
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load service requests.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, [status]);

  function formatDate(date) {
    if (!date) return 'N/A';

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function formatStatus(value) {
    if (!value) return 'Unknown';

    return value
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Service Requests</h1>
          <p className="muted">
            Monitor and track service requests across FixMate.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadRequests(true)}
          disabled={loading || refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>All Requests</h2>
            <p className="muted">
              {requests.length} request(s) found
            </p>
          </div>

          <select
            className="ui-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ maxWidth: '220px' }}
          >
            <option value="">All Statuses</option>
            <option value="requested">Requested</option>
            <option value="accepted">Accepted</option>
            <option value="on_the_way">On The Way</option>
            <option value="arrived">Arrived</option>
            <option value="repairing">Repairing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {error && (
          <div
            style={{
              padding: '14px',
              color: '#dc2626',
            }}
          >
            {error}

            <button
              type="button"
              className="ui-btn ui-btn-ghost"
              onClick={() => loadRequests()}
              style={{ marginLeft: '10px' }}
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="admin-empty">
            Loading service requests...
          </div>
        ) : requests.length === 0 ? (
          <div className="admin-empty">
            No service requests found.
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Customer</th>
                  <th>Technician</th>
                  <th>Status</th>
                  <th>Created Date</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request._id}>
                    <td>
                      <strong>
                        {request._id?.slice(-8).toUpperCase() || 'N/A'}
                      </strong>
                    </td>

                    <td>
                      <div>
                        <strong>
                          {request.customer?.name || 'Not available'}
                        </strong>
                        <p className="muted">
                          {request.customer?.email || ''}
                        </p>
                      </div>
                    </td>

                    <td>
                      <div>
                        <strong>
                          {request.technician?.name || 'Not assigned'}
                        </strong>
                        <p className="muted">
                          {request.technician?.email || ''}
                        </p>
                      </div>
                    </td>

                    <td>
                      <span className="role-badge">
                        {formatStatus(request.status)}
                      </span>
                    </td>

                    <td>
                      {formatDate(request.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

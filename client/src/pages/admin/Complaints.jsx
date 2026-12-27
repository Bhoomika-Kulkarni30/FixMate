
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [processing, setProcessing] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [selectedComplaint, setSelectedComplaint] = useState('');
  const [selectedMessage, setSelectedMessage] = useState('');
  const [status, setStatus] = useState('');
  const [adminNote, setAdminNote] = useState('');

  async function loadComplaints(isRefresh = false) {
    try {
      setError('');

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const res = await api.get('/admin/complaints');
      const data = res.data?.data ?? res.data;

      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load complaints.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadComplaints();
  }, []);

  function openComplaint(complaint) {
    setSelectedComplaint(complaint._id);
    setSelectedMessage(complaint.message || 'No complaint message available.');
    setStatus(complaint.status || 'open');
    setAdminNote(complaint.adminNote || '');
    setMessage('');
    setError('');
  }

  function closeComplaint() {
    setSelectedComplaint('');
    setSelectedMessage('');
    setStatus('');
    setAdminNote('');
    setError('');
  }

  async function updateComplaint() {
    if (!selectedComplaint) return;

    if (!status.trim()) {
      setError('Please select a complaint status.');
      return;
    }

    try {
      setProcessing(selectedComplaint);
      setError('');
      setMessage('');

      const res = await api.patch(
        `/admin/complaints/${selectedComplaint}`,
        {
          status,
          adminNote,
        }
      );

      const updatedComplaint = res.data?.data ?? res.data;

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint._id === selectedComplaint
            ? { ...complaint, ...updatedComplaint }
            : complaint
        )
      );

      setMessage('Complaint updated successfully.');
      closeComplaint();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update complaint.'
      );
    } finally {
      setProcessing('');
    }
  }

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
          <h1>Complaints</h1>
          <p className="muted">
            Review and manage customer and technician complaints.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadComplaints(true)}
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
            marginBottom: '16px',
            color: '#dc2626',
          }}
        >
          {error}
        </div>
      )}

      {message && (
        <div
          className="ui-card"
          style={{
            padding: '14px',
            marginBottom: '16px',
            color: '#15803d',
          }}
        >
          {message}
        </div>
      )}

      <div className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>All Complaints</h2>
            <p className="muted">
              {complaints.length} complaint(s) found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="admin-empty">
            Loading complaints...
          </div>
        ) : complaints.length === 0 ? (
          <div className="admin-empty">
            No complaints found.
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Customer</th>
                  <th>Technician</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td>
                      <strong>
                        {complaint._id?.slice(-8).toUpperCase() || 'N/A'}
                      </strong>
                    </td>

                    <td>
                      {complaint.customer?.name || 'Not available'}
                      <p className="muted">
                        {complaint.customer?.email || ''}
                      </p>
                    </td>

                    <td>
                      {complaint.technician?.name || 'Not assigned'}
                      <p className="muted">
                        {complaint.technician?.email || ''}
                      </p>
                    </td>

                    <td>
                      <span className="role-badge">
                        {formatStatus(complaint.status)}
                      </span>
                    </td>

                    <td>{formatDate(complaint.createdAt)}</td>

                    <td>
                      <button
                        type="button"
                        className="ui-btn ui-btn-primary"
                        onClick={() => openComplaint(complaint)}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedComplaint && (
        <div
          className="admin-card"
          style={{
            marginTop: '24px',
            padding: '22px',
          }}
        >
          <div className="admin-card-header">
            <h2>Update Complaint</h2>

            <button
              type="button"
              className="ui-btn ui-btn-ghost"
              onClick={closeComplaint}
              disabled={processing === selectedComplaint}
            >
              Close
            </button>
          </div>

          <div style={{ display: 'grid', gap: '16px' }}>
            <div>
              <label>Complaint Message</label>
              <p>{selectedMessage}</p>
            </div>

            <div>
              <label htmlFor="complaint-status">
                Complaint Status
              </label>

              <select
                id="complaint-status"
                className="ui-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="open">Open</option>
                <option value="in_review">In Review</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            <div>
              <label htmlFor="admin-note">
                Admin Note
              </label>

              <textarea
                id="admin-note"
                className="ui-input"
                rows="4"
                placeholder="Enter your review notes..."
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="ui-btn ui-btn-primary"
              onClick={updateComplaint}
              disabled={processing === selectedComplaint}
            >
              {processing === selectedComplaint
                ? 'Updating...'
                : 'Save Changes'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

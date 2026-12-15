
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianActiveJob() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingJobs, setUpdatingJobs] = useState({});

  async function loadJobs() {
    try {
      const res = await api.get('/service-requests?scope=active');

      setJobs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Unable to load active jobs:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();

    const interval = setInterval(loadJobs, 5000);

    return () => clearInterval(interval);
  }, []);

  async function updateStatus(id, status) {
    if (updatingJobs[id]) return;

    setUpdatingJobs((prev) => ({
      ...prev,
      [id]: true,
    }));

    try {
      await api.patch(`/service-requests/${id}/status`, {
        status,
      });

      await loadJobs();
    } catch (err) {
      console.error('Unable to update service status:', err);

      alert(
        err.response?.data?.message ||
        'Unable to update service status. Please try again.'
      );
    } finally {
      setUpdatingJobs((prev) => ({
        ...prev,
        [id]: false,
      }));
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <h1>Active Job</h1>
        <p className="muted">Loading...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">TECHNICIAN</p>
          <h1>Active Jobs</h1>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div className="ui-card">
          <h2>No active jobs</h2>
          <p className="muted">
            Accepted customer requests will appear here.
          </p>
        </div>
      ) : (
        <div className="stats-grid">
          {jobs.map((job) => (
            <div className="stat-card" key={job._id}>
              <span>{job.category || 'Service Request'}</span>

              <strong>{job.problem || 'No problem description'}</strong>

              <small>
                Customer: {job.customer?.name || 'Not available'}
              </small>

              <small>
                Address: {job.location?.address || 'Not available'}
              </small>

              <small>
                Status: {job.status?.replaceAll('_', ' ') || 'Unknown'}
              </small>

              {job.status === 'accepted' && (
                <button
                  type="button"
                  className="ui-btn ui-btn-primary"
                  disabled={!!updatingJobs[job._id]}
                  onClick={() => updateStatus(job._id, 'on_the_way')}
                >
                  {updatingJobs[job._id] ? 'Updating...' : 'Start Journey'}
                </button>
              )}

              {job.status === 'on_the_way' && (
                <button
                  type="button"
                  className="ui-btn ui-btn-primary"
                  disabled={!!updatingJobs[job._id]}
                  onClick={() => updateStatus(job._id, 'arrived')}
                >
                  {updatingJobs[job._id] ? 'Updating...' : 'Mark Arrived'}
                </button>
              )}

              {job.status === 'arrived' && (
                <button
                  type="button"
                  className="ui-btn ui-btn-primary"
                  disabled={!!updatingJobs[job._id]}
                  onClick={() => updateStatus(job._id, 'repairing')}
                >
                  {updatingJobs[job._id] ? 'Updating...' : 'Start Repair'}
                </button>
              )}

              {job.status === 'repairing' && (
                <button
                  type="button"
                  className="ui-btn ui-btn-primary"
                  disabled={!!updatingJobs[job._id]}
                  onClick={() => updateStatus(job._id, 'completed')}
                >
                  {updatingJobs[job._id] ? 'Updating...' : 'Complete Job'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

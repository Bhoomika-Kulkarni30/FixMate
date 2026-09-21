import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianActiveJob() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadJobs() {
    try {
      const res = await api.get('/service-requests?scope=active');
      setJobs(res.data);
    } catch (err) {
      console.error(err);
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
    try {
      await api.patch(`/service-requests/${id}/status`, {
        status,
      });

      loadJobs();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
        'Unable to update service status'
      );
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

              <span>{job.category}</span>

              <strong>{job.problem}</strong>

              <small>
                Customer: {job.customer?.name}
              </small>

              <small>
                Address: {job.location?.address}
              </small>

              <small>
                Status: {job.status}
              </small>

              {job.status === 'accepted' && (
                <button
                  className="ui-btn ui-btn-primary"
                  onClick={() =>
                    updateStatus(job._id, 'on_the_way')
                  }
                >
                  Start Journey
                </button>
              )}

              {job.status === 'on_the_way' && (
                <button
                  className="ui-btn ui-btn-primary"
                  onClick={() =>
                    updateStatus(job._id, 'arrived')
                  }
                >
                  Mark Arrived
                </button>
              )}

              {job.status === 'arrived' && (
                <button
                  className="ui-btn ui-btn-primary"
                  onClick={() =>
                    updateStatus(job._id, 'repairing')
                  }
                >
                  Start Repair
                </button>
              )}

              {job.status === 'repairing' && (
                <button
                  className="ui-btn ui-btn-primary"
                  onClick={() =>
                    updateStatus(job._id, 'completed')
                  }
                >
                  Complete Job
                </button>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
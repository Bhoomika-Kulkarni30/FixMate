
import { useEffect, useRef, useState } from 'react';
import api from '../../services/api';

const jobStages = [
  { value: 'accepted', label: 'Accepted' },
  { value: 'on_the_way', label: 'On the way' },
  { value: 'arrived', label: 'Arrived' },
  { value: 'repairing', label: 'Repairing' },
  { value: 'completed', label: 'Completed' },
];

const nextStatus = {
  accepted: 'on_the_way',
  on_the_way: 'arrived',
  arrived: 'repairing',
  repairing: 'completed',
};

const actionLabels = {
  accepted: 'Start Journey',
  on_the_way: 'Mark Arrived',
  arrived: 'Start Repair',
  repairing: 'Complete Job',
};

export default function TechnicianActiveJob() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [updatingJobs, setUpdatingJobs] = useState({});

  const loadingRef = useRef(false);
  const refreshRef = useRef(false);

  async function loadJobs(showLoading = false) {
    if (loadingRef.current) {
      refreshRef.current = true;
      return;
    }

    loadingRef.current = true;

    if (showLoading) {
      setLoading(true);
    }

    try {
      const res = await api.get('/service-requests?scope=active');
      const data = res.data?.data || res.data;

      if (!Array.isArray(data)) {
        throw new Error('Invalid active jobs data received.');
      }

      setJobs(data);
      setError('');
    } catch (err) {
      console.error('Unable to load active jobs:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load active jobs. Please try again.'
      );
    } finally {
      loadingRef.current = false;
      setLoading(false);

      if (refreshRef.current) {
        refreshRef.current = false;
        loadJobs();
      }
    }
  }

  useEffect(() => {
    loadJobs(true);

    const interval = setInterval(() => {
      loadJobs();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  function getLocation(job) {
    const location = job.location;

    if (typeof location === 'string') {
      return location;
    }

    if (location && typeof location === 'object') {
      return [
        location.address,
        location.city,
      ].filter(Boolean).join(', ') || 'Not available';
    }

    return 'Not available';
  }

  async function updateStatus(id, status) {
    if (updatingJobs[id]) return;

    setMessage('');
    setError('');

    setUpdatingJobs((prev) => ({
      ...prev,
      [id]: true,
    }));

    try {
      await api.patch(`/service-requests/${id}/status`, {
        status,
      });

      setMessage('Job status updated successfully.');

      await loadJobs();
    } catch (err) {
      console.error('Unable to update service status:', err);

      setError(
        err.response?.data?.message ||
        'Unable to update service status. Please try again.'
      );

      await loadJobs();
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
        <div className="page-header">
          <div>
            <p className="eyebrow">TECHNICIAN WORKSPACE</p>
            <h1>Active Jobs</h1>
            <p className="muted">Loading your active jobs...</p>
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
          <h1>Active Jobs</h1>
          <p className="muted">
            Track your accepted jobs and update their progress.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadJobs(true)}
          disabled={loadingRef.current}
        >
          Refresh Jobs
        </button>
      </div>

      {error && (
        <div
          className="ui-card"
          role="alert"
          style={{ marginBottom: '18px' }}
        >
          <p style={{ color: 'var(--danger)', marginTop: 0 }}>
            {error}
          </p>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadJobs(true)}
          >
            Try Again
          </button>
        </div>
      )}

      {message && (
        <div
          className="ui-card"
          role="status"
          style={{ marginBottom: '18px' }}
        >
          <p style={{ color: 'var(--success)', margin: 0 }}>
            {message}
          </p>
        </div>
      )}

      <div
        className="ui-card"
        style={{ marginBottom: '20px' }}
      >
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
            <h2 style={{ margin: 0 }}>Current Work</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              Jobs assigned to you that are still in progress.
            </p>
          </div>

          <strong
            style={{
              color: 'var(--brand)',
              fontSize: '23px',
            }}
          >
            {jobs.length}
          </strong>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div
          className="ui-card"
          style={{
            padding: '45px 20px',
            textAlign: 'center',
          }}
        >
          <h2>No active jobs</h2>
          <p className="muted">
            Accepted customer requests will appear here.
          </p>
          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadJobs(true)}
          >
            Refresh Jobs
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
          {jobs.map((job) => {
            const currentStage = jobStages.findIndex(
              (stage) => stage.value === job.status
            );

            const action = nextStatus[job.status];
            const isUpdating = !!updatingJobs[job._id];

            return (
              <div
                className="ui-card"
                key={job._id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                  minWidth: 0,
                  padding: '22px',
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '5px 10px',
                      borderRadius: '20px',
                      background: 'var(--brand-soft)',
                      color: 'var(--brand)',
                      fontSize: '12px',
                      fontWeight: 700,
                      textTransform: 'capitalize',
                    }}
                  >
                    {job.category || 'Service Request'}
                  </span>

                  <h2
                    style={{
                      fontSize: '22px',
                      lineHeight: 1.35,
                      margin: '12px 0 5px',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {job.problem || 'Repair Service'}
                  </h2>

                  <p className="muted" style={{ margin: 0 }}>
                    Job ID: {job._id}
                  </p>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gap: '12px',
                    fontSize: '14px',
                  }}
                >
                  <div>
                    <span className="muted">Customer</span>
                    <p style={{ margin: '3px 0 0', fontWeight: 600 }}>
                      {job.customer?.name || 'Not available'}
                    </p>
                  </div>

                  <div>
                    <span className="muted">Service Address</span>
                    <p style={{ margin: '3px 0 0', fontWeight: 600 }}>
                      {getLocation(job)}
                    </p>
                  </div>

                  <div>
                    <span className="muted">Description</span>
                    <p
                      style={{
                        margin: '3px 0 0',
                        lineHeight: 1.6,
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {job.description || 'No additional description provided.'}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--line)',
                    paddingTop: '16px',
                  }}
                >
                  <p
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      margin: '0 0 14px',
                    }}
                  >
                    Job Progress
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: '4px',
                    }}
                  >
                    {jobStages.map((stage, index) => {
                      const completed = currentStage >= index;
                      const active = currentStage === index;

                      return (
                        <div
                          key={stage.value}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            textAlign: 'center',
                          }}
                        >
                          <div
                            style={{
                              height: '7px',
                              borderRadius: '10px',
                              background: completed
                                ? 'var(--success)'
                                : 'var(--line)',
                              marginBottom: '8px',
                            }}
                          />

                          <span
                            style={{
                              display: 'block',
                              fontSize: '10px',
                              lineHeight: 1.4,
                              fontWeight: active ? 700 : 500,
                              color: active
                                ? 'var(--brand)'
                                : 'var(--muted)',
                              overflowWrap: 'anywhere',
                            }}
                          >
                            {stage.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--line)',
                  }}
                >
                  <p
                    style={{
                      fontSize: '13px',
                      color: 'var(--muted)',
                      margin: '0 0 12px',
                    }}
                  >
                    Current status:{' '}
                    <strong
                      style={{
                        color: 'var(--ink)',
                        textTransform: 'capitalize',
                      }}
                    >
                      {job.status?.replaceAll('_', ' ') || 'Unknown'}
                    </strong>
                  </p>

                  {action ? (
                    <button
                      type="button"
                      className="ui-btn ui-btn-primary"
                      style={{ width: '100%' }}
                      disabled={isUpdating}
                      onClick={() => updateStatus(job._id, action)}
                    >
                      {isUpdating
                        ? 'Updating Status...'
                        : actionLabels[job.status]}
                    </button>
                  ) : (
                    <p
                      className="muted"
                      style={{ margin: 0, fontSize: '13px' }}
                    >
                      {job.status === 'completed'
                        ? 'This job has been completed.'
                        : 'No status action is currently available.'}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

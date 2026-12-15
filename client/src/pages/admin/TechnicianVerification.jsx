
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianVerification() {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState({});

  async function loadTechnicians() {
    try {
      const res = await api.get('/admin/technicians/pending');

      setTechnicians(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (err) {
      console.error('Unable to load technician applications:', err);
    } finally {
      setLoading(false);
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

    try {
      await api.patch(`/admin/technicians/${id}/verify`, {
        status,
      });

      setTechnicians((prev) =>
        prev.filter((tech) => tech._id !== id)
      );
    } catch (err) {
      console.error('Technician verification failed:', err);

      alert(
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
      <div className="ui-card">
        <p>Loading technician applications...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">ADMIN</p>

          <h1>Technician Verification</h1>

          <p className="muted">
            Review technician applications before they can accept jobs.
          </p>
        </div>
      </div>

      {technicians.length === 0 ? (
        <div className="ui-card">
          <h2>No pending technicians</h2>

          <p className="muted">
            There are currently no technician applications waiting for approval.
          </p>
        </div>
      ) : (
        <div className="stats-grid">
          {technicians.map((tech) => (
            <div className="ui-card" key={tech._id}>
              <p className="eyebrow">
                TECHNICIAN APPLICATION
              </p>

              <h2>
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

              {Array.isArray(tech.services) && tech.services.length > 0 && (
                <p>
                  <strong>Services:</strong>{' '}
                  {tech.services.join(', ')}
                </p>
              )}

              <p>
                <strong>Status:</strong> Pending verification
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  marginTop: '20px',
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
                  {processing[tech._id] ? 'Processing...' : 'Approve'}
                </button>

                <button
                  type="button"
                  className="ui-btn"
                  disabled={!!processing[tech._id]}
                  onClick={() =>
                    verifyTechnician(tech._id, 'rejected')
                  }
                >
                  {processing[tech._id] ? 'Processing...' : 'Reject'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

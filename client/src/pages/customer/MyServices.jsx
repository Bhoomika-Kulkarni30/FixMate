
import { useEffect, useState } from 'react';
import api from '../../services/api';

const labels = {
  requested: 'Request Submitted',
  accepted: 'Technician Accepted',
  on_the_way: 'Technician On The Way',
  arrived: 'Technician Arrived',
  repairing: 'Repair In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  rejected: 'Rejected',
};

export default function MyServices() {
  const [services, setServices] = useState([]);
  const [payment, setPayment] = useState({});
  const [method, setMethod] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState({});

  async function load(showLoading = false) {
    if (showLoading) {
      setLoading(true);
    }

    try {
      setError('');

      const res = await api.get('/service-requests');

      const serviceData = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

      setServices(serviceData);

      const completedServices = serviceData.filter(
        (service) => service.status === 'completed'
      );

      const paymentResults = await Promise.all(
        completedServices.map(async (service) => {
          try {
            const response = await api.get(
              `/payments/${service._id}`
            );

            return {
              id: service._id,
              data: response.data,
            };
          } catch (err) {
            console.error(
              `Unable to load payment for service ${service._id}:`,
              err
            );

            return {
              id: service._id,
              data: null,
            };
          }
        })
      );

      setPayment((prev) => {
        const updated = { ...prev };

        paymentResults.forEach((result) => {
          if (result.data) {
            updated[result.id] = result.data;
          }
        });

        return updated;
      });
    } catch (err) {
      console.error('Failed to load services:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load your services. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(true);

    const timer = setInterval(() => {
      load();
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  async function pay(service) {
    if (paying[service._id] || payment[service._id]) {
      return;
    }

    setPaying((prev) => ({
      ...prev,
      [service._id]: true,
    }));

    try {
      const res = await api.post('/payments', {
        serviceRequestId: service._id,
        method: method[service._id] || 'upi',
      });

      setPayment((prev) => ({
        ...prev,
        [service._id]: res.data,
      }));

      alert('Payment successful');
    } catch (err) {
      console.error('Payment failed:', err);

      alert(
        err.response?.data?.message ||
        'Payment failed. Please try again.'
      );
    } finally {
      setPaying((prev) => ({
        ...prev,
        [service._id]: false,
      }));
    }
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">FIXMATE</p>

          <h1>My Services</h1>

          <p className="muted">
            Track your service requests.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn"
          onClick={() => load(true)}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div className="ui-card">
          <p className="muted">{error}</p>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => load(true)}
            disabled={loading}
          >
            Try Again
          </button>
        </div>
      )}

      {loading ? (
        <div className="ui-card">
          <p className="muted">Loading your services...</p>
        </div>
      ) : services.length === 0 ? (
        <div className="ui-card">
          <h2>No services yet</h2>

          <p className="muted">
            Your service requests will appear here after you book a technician.
          </p>
        </div>
      ) : (
        <div className="stats-grid">
          {services.map((service) => {
            const amount =
              (Number(
                service.finalPrice ||
                service.estimatedPriceMin ||
                0
              )) +
              (service.additionalApproved
                ? Number(service.additionalCharges || 0)
                : 0);

            return (
              <div className="ui-card" key={service._id}>
                <p className="eyebrow">
                  {service.category}
                </p>

                <h2>{service.problem}</h2>

                <p className="muted">
                  {service.description}
                </p>

                <p>
                  <strong>Status:</strong>{' '}
                  {labels[service.status] || service.status}
                </p>

                {service.technician && (
                  <p>
                    <strong>Technician:</strong>{' '}
                    {service.technician.name || 'Not available'}
                    {service.technician.phone &&
                      ` · ${service.technician.phone}`}
                  </p>
                )}

                <p>
                  <strong>Price:</strong> ₹{amount}
                </p>

                <hr />

                <h3>Timeline</h3>

                {Array.isArray(service.timeline) &&
                service.timeline.length > 0 ? (
                  service.timeline.map((item, i) => (
                    <p
                      key={item._id || i}
                      className="muted"
                    >
                      ✓ {labels[item.status] || item.status}
                      <br />
                      {item.at
                        ? new Date(item.at).toLocaleString()
                        : 'Time unavailable'}
                    </p>
                  ))
                ) : (
                  <p className="muted">
                    No timeline updates available yet.
                  </p>
                )}

                {service.status === 'completed' && (
                  <>
                    <hr />

                    <h3>Payment</h3>

                    {payment[service._id] ? (
                      <p>
                        ✓ Paid via{' '}
                        {payment[service._id].method
                          ? payment[service._id].method.toUpperCase()
                          : 'Unknown'}
                      </p>
                    ) : (
                      <>
                        <select
                          className="ui-input"
                          value={method[service._id] || 'upi'}
                          onChange={(e) =>
                            setMethod((prev) => ({
                              ...prev,
                              [service._id]: e.target.value,
                            }))
                          }
                          disabled={!!paying[service._id]}
                        >
                          <option value="upi">UPI</option>
                          <option value="card">Card</option>
                          <option value="cash">Cash</option>
                        </select>

                        <button
                          type="button"
                          className="ui-btn ui-btn-primary"
                          onClick={() => pay(service)}
                          disabled={!!paying[service._id]}
                        >
                          {paying[service._id]
                            ? 'Processing...'
                            : `Pay ₹${amount}`}
                        </button>
                      </>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

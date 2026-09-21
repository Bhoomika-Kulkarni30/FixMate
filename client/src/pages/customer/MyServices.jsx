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
};

export default function MyServices() {
  const [services, setServices] = useState([]);
  const [payment, setPayment] = useState({});
  const [method, setMethod] = useState({});

  async function load() {
    try {
      const res = await api.get('/service-requests');
      setServices(res.data);

      res.data
        .filter((s) => s.status === 'completed')
        .forEach(async (s) => {
          const p = await api.get(`/payments/${s._id}`);
          if (p.data) {
            setPayment((old) => ({
              ...old,
              [s._id]: p.data,
            }));
          }
        });
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);

  async function pay(service) {
    try {
      const res = await api.post('/payments', {
        serviceRequestId: service._id,
        method: method[service._id] || 'upi',
      });

      setPayment((old) => ({
        ...old,
        [service._id]: res.data,
      }));

      alert('Payment successful');
    } catch (err) {
      alert(err.response?.data?.message || 'Payment failed');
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
      </div>

      {services.length === 0 ? (
        <div className="ui-card">
          <h2>No services yet</h2>
        </div>
      ) : (
        <div className="stats-grid">
          {services.map((service) => {
            const amount =
              (service.finalPrice ||
                service.estimatedPriceMin ||
                0) +
              (service.additionalApproved
                ? service.additionalCharges || 0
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
                    {service.technician.name}
                    {service.technician.phone &&
                      ` · ${service.technician.phone}`}
                  </p>
                )}

                <p>
                  <strong>Price:</strong> ₹{amount}
                </p>

                <hr />

                <h3>Timeline</h3>

                {service.timeline?.map((item, i) => (
                  <p key={i} className="muted">
                    ✓ {labels[item.status] || item.status}
                    <br />
                    {new Date(item.at).toLocaleString()}
                  </p>
                ))}

                {service.status === 'completed' && (
                  <>
                    <hr />

                    <h3>Payment</h3>

                    {payment[service._id] ? (
                      <p>
                        ✓ Paid via{' '}
                        {payment[service._id].method.toUpperCase()}
                      </p>
                    ) : (
                      <>
                        <select
                          className="ui-input"
                          value={method[service._id] || 'upi'}
                          onChange={(e) =>
                            setMethod({
                              ...method,
                              [service._id]: e.target.value,
                            })
                          }
                        >
                          <option value="upi">UPI</option>
                          <option value="card">Card</option>
                          <option value="cash">Cash</option>
                        </select>

                        <button
                          className="ui-btn ui-btn-primary"
                          onClick={() => pay(service)}
                        >
                          Pay ₹{amount}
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

import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TechnicianHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  async function loadHistory(showLoading = false) {
    if (showLoading) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    try {
      setError('');

      const res = await api.get('/history/technician');
      const data = res.data?.data ?? res.data;

      if (!Array.isArray(data)) {
        throw new Error('Invalid service history received.');
      }

      setHistory(data);
    } catch (err) {
      console.error('Unable to load service history:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load service history. Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadHistory(true);
  }, []);

  function formatDate(date) {
    if (!date) return 'Date unavailable';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function formatAmount(amount) {
    const value = Number(amount);

    if (!Number.isFinite(value)) {
      return 'Not specified';
    }

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  }

  if (loading) {
    return (
      <div className="dashboard">
        <p className="eyebrow">WORK RECORDS</p>
        <h1>Service History</h1>
        <p className="muted">Loading your completed services...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">TECHNICIAN WORKSPACE</p>
          <h1>Service History</h1>
          <p className="muted">
            Review your previously completed customer services.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadHistory()}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh History'}
        </button>
      </div>

      {error && (
        <div className="ui-card" role="alert" style={{ marginBottom: '20px' }}>
          <p style={{ color: 'var(--danger)' }}>{error}</p>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={() => loadHistory()}
            disabled={refreshing}
          >
            Try Again
          </button>
        </div>
      )}

      {!error && (
        <>
          <div className="stats-grid">
            <div
              className="stat-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '9px',
                minHeight: '115px',
              }}
            >
              <span>Completed Services</span>
              <strong style={{ fontSize: '30px' }}>
                {history.length}
              </strong>
              <small>Recorded in your work history</small>
            </div>
          </div>

          {history.length === 0 ? (
            <div
              className="ui-card"
              style={{
                marginTop: '20px',
                padding: '45px 20px',
                textAlign: 'center',
              }}
            >
              <h2>No completed services yet</h2>
              <p className="muted">
                Once you complete your first service, its details will
                automatically appear here.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '18px', marginTop: '20px' }}>
              {history.map((item) => (
                <div
                  className="ui-card"
                  key={item._id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '17px',
                    padding: '22px',
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <p className="eyebrow" style={{ margin: '0 0 8px' }}>
                        COMPLETED SERVICE
                      </p>

                      <h2
                        style={{
                          margin: '0 0 7px',
                          fontSize: '20px',
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {item.serviceType || item.problem || 'Service'}
                      </h2>

                      <p className="muted" style={{ margin: 0 }}>
                        Customer: {item.customer?.name || 'Not available'}
                      </p>
                    </div>

                    <span
                      style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        background: 'var(--success-soft)',
                        color: 'var(--success)',
                        fontSize: '12px',
                        fontWeight: 700,
                        textTransform: 'capitalize',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.status || 'Completed'}
                    </span>
                  </div>

                  {item.problem && item.serviceType && (
                    <div>
                      <span className="muted" style={{ fontSize: '13px' }}>
                        Reported Problem
                      </span>
                      <p style={{ margin: '5px 0 0', lineHeight: 1.6 }}>
                        {item.problem}
                      </p>
                    </div>
                  )}

                  {item.product && (
                    <div>
                      <span className="muted" style={{ fontSize: '13px' }}>
                        Product
                      </span>
                      <p style={{ margin: '5px 0 0', fontWeight: 600 }}>
                        {item.product.name || 'Product'}
                        {item.product.brand
                          ? ` · ${item.product.brand}`
                          : ''}
                      </p>
                    </div>
                  )}

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '16px',
                      borderTop: '1px solid var(--line)',
                      paddingTop: '16px',
                    }}
                  >
                    <div>
                      <span className="muted" style={{ fontSize: '13px' }}>
                        Completed On
                      </span>
                      <p style={{ margin: '5px 0 0', fontWeight: 600 }}>
                        {formatDate(item.completedAt)}
                      </p>
                    </div>

                    <div>
                      <span className="muted" style={{ fontSize: '13px' }}>
                        Service Amount
                      </span>
                      <p
                        style={{
                          margin: '5px 0 0',
                          fontWeight: 700,
                          fontSize: '19px',
                          color: 'var(--success)',
                        }}
                      >
                        {formatAmount(item.amount)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

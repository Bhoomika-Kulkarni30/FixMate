
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadUsers = async (showRefreshing = false) => {
    try {
      if (showRefreshing) {
        setRefreshing(true);
      }

      setError('');

      const res = await api.get('/admin/users');
      const data = res.data?.data ?? res.data;

      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load users. Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <p className="eyebrow">ADMIN MANAGEMENT</p>
          <h1>Users</h1>
          <p>View registered users in FixMate.</p>
        </div>

        <div className="admin-count">
          {users.length} Users
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h2>Registered Users</h2>

          <button
            type="button"
            className="ui-btn"
            onClick={() => loadUsers(true)}
            disabled={loading || refreshing}
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {error && !loading && (
          <div>
            <p
              className="admin-empty"
              style={{ color: 'var(--danger)' }}
            >
              {error}
            </p>

            <button
              type="button"
              className="ui-btn ui-btn-primary"
              onClick={() => loadUsers(true)}
              disabled={refreshing}
            >
              {refreshing ? 'Retrying...' : 'Try Again'}
            </button>
          </div>
        )}

        {loading ? (
          <p className="admin-empty">Loading users...</p>
        ) : error ? null : users.length === 0 ? (
          <p className="admin-empty">
            No users registered yet.
          </p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name || '—'}</td>
                    <td>{user.email || '—'}</td>
                    <td>{user.phone || '—'}</td>

                    <td>
                      <span
                        className={`role-badge ${user.role || 'customer'}`}
                      >
                        {user.role || 'customer'}
                      </span>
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

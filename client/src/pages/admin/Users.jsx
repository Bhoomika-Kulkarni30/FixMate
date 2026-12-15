
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    try {
      setError('');

      const res = await api.get('/admin/users');

      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to load users:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load users. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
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
            onClick={loadUsers}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {loading ? (
          <p className="admin-empty">Loading users...</p>
        ) : error ? (
          <div>
            <p className="admin-empty">{error}</p>

            <button
              type="button"
              className="ui-btn ui-btn-primary"
              onClick={loadUsers}
            >
              Try Again
            </button>
          </div>
        ) : users.length === 0 ? (
          <p className="admin-empty">No users registered yet.</p>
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

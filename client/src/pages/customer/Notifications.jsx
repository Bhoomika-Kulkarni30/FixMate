
import { Link } from 'react-router-dom';

export default function Notifications() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">NOTIFICATIONS</p>

          <h1>Notifications</h1>

          <p className="muted">
            Stay updated about your services and account.
          </p>
        </div>
      </div>

      <div className="ui-card">
        <h2>No new notifications</h2>

        <p className="muted">
          Your latest FixMate notifications will appear here.
          Updates about technician assignments and service progress
          will be displayed when notification support is available.
        </p>

        <Link
          to="/app/activity"
          className="ui-btn ui-btn-ghost"
        >
          View My Services
        </Link>
      </div>
    </div>
  );
}

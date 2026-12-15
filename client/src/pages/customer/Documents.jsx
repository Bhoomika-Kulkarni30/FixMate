
import { Link } from 'react-router-dom';

export default function Documents() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">DOCUMENTS</p>

          <h1>My Documents</h1>

          <p className="muted">
            Access your service documents, invoices and records.
          </p>
        </div>
      </div>

      <div className="ui-card">
        <h2>No documents available</h2>

        <p className="muted">
          Documents generated from your services will appear here.
          Once available, you can access your invoices and service records.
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

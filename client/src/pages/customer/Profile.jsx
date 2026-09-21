export default function Profile() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">ACCOUNT</p>
          <h1>My Profile</h1>
          <p className="muted">
            Manage your FixMate account information.
          </p>
        </div>
      </div>

      <div className="ui-card">
        <h2>Profile Information</h2>

        <div className="form-grid">
          <div className="ui-field">
            <span className="ui-label">Name</span>
            <input className="ui-input" placeholder="Your name" />
          </div>

          <div className="ui-field">
            <span className="ui-label">Email</span>
            <input className="ui-input" placeholder="Your email" />
          </div>
        </div>

        <button className="ui-btn ui-btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  );
}

import { ShieldCheck, Server, Database, Info, Settings as SettingsIcon } from 'lucide-react';

export default function Settings() {
  const sections = [
    {
      title: 'Platform Information',
      description: 'Basic information about the FixMate application.',
      icon: Info,
      details: [
        { label: 'Application Name', value: 'FixMate' },
        { label: 'Application Type', value: 'MERN Stack Web Application' },
        { label: 'User Roles', value: 'Customer, Technician, Admin' },
      ],
    },
    {
      title: 'Security',
      description: 'Authentication and access control information.',
      icon: ShieldCheck,
      details: [
        { label: 'Authentication', value: 'Protected routes' },
        { label: 'Admin Access', value: 'Admin role required' },
        { label: 'API Protection', value: 'Authenticated requests' },
      ],
    },
    {
      title: 'Technology',
      description: 'The technologies used by the platform.',
      icon: Server,
      details: [
        { label: 'Frontend', value: 'React' },
        { label: 'Backend', value: 'Node.js and Express' },
        { label: 'Database', value: 'MongoDB' },
      ],
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Settings</h1>
          <p className="muted">
            Platform information and administration overview.
          </p>
        </div>
      </div>

      <div
        className="admin-card"
        style={{
          padding: '20px',
          marginBottom: '24px',
        }}
      >
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <SettingsIcon size={26} />

          <div>
            <h2>Admin Control Center</h2>
            <p className="muted">
              Manage the platform through the available administration modules.
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <div className="admin-card" key={section.title}>
              <div
                className="admin-card-header"
                style={{ padding: '20px' }}
              >
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Icon size={22} />

                  <div>
                    <h2>{section.title}</h2>
                    <p className="muted">{section.description}</p>
                  </div>
                </div>
              </div>

              <div style={{ padding: '0 20px 20px' }}>
                {section.details.map((detail) => (
                  <div
                    key={detail.label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '16px',
                      padding: '12px 0',
                      borderBottom: '1px solid #e5e7eb',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span className="muted">{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="admin-card"
        style={{
          padding: '20px',
          marginTop: '24px',
        }}
      >
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Database size={22} />

          <div>
            <h2>Database Information</h2>
            <p className="muted">
              FixMate uses MongoDB to store application data. Database
              connection and configuration are managed by the backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

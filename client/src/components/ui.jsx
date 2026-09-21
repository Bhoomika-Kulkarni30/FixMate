import React from 'react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`ui-btn ui-btn-${variant} ${className}`} {...props}>{children}</button>;
}

export function Input({ label, error, className = '', ...props }) {
  return (
    <label className={`ui-field ${className}`}>
      {label && <span className="ui-label">{label}</span>}
      <input className="ui-input" {...props} />
      {error && <span className="ui-error">{error}</span>}
    </label>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <label className="ui-field">
      {label && <span className="ui-label">{label}</span>}
      <select className="ui-input" {...props}>{children}</select>
    </label>
  );
}

export function Card({ children, className = '' }) {
  return <div className={`ui-card ${className}`}>{children}</div>;
}

export function Badge({ children, tone = 'brand' }) {
  return <span className={`ui-badge ui-badge-${tone}`}>{children}</span>;
}

export function Avatar({ name, src, size = 40 }) {
  const initials = String(name || 'U').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return src
    ? <img src={src} alt={name} className="avatar" style={{ width: size, height: size }} />
    : <div className="avatar avatar-fallback" style={{ width: size, height: size }}>{initials}</div>;
}

export function EmptyState({ title, body, action }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{body}</p>
      {action && <div className="empty-action">{action}</div>}
    </div>
  );
}

export function LoadingSkeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />;
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <div className="modal-content">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, title, body, onCancel, onConfirm }) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="muted">{body}</p>
      <div className="modal-actions">
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button onClick={onConfirm}>Confirm</Button>
      </div>
    </Modal>
  );
}

export function RatingStars({ value, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" className={n <= value ? 'star active' : 'star'} onClick={() => onChange?.(n)}>★</button>
      ))}
    </div>
  );
}

export function StatusTimeline({ status }) {
  const steps = ['requested', 'accepted', 'on_the_way', 'arrived', 'repairing', 'completed'];
  const idx = steps.indexOf(status);
  return (
    <ol className="timeline">
      {steps.map((s, i) => {
        const done = idx > i || status === 'completed';
        const current = idx === i && status !== 'completed' && status !== 'cancelled';
        return (
          <li key={s} className="timeline-item">
            <span className={`timeline-dot ${done ? 'done' : current ? 'current' : ''}`}>{done ? '✓' : i + 1}</span>
            <span className={done || current ? 'font-medium' : 'muted'}>{s.replaceAll('_', ' ')}</span>
          </li>
        );
      })}
    </ol>
  );
}

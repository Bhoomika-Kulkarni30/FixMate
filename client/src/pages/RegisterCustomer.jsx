
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { useToast } from '../hooks/ToastContext';
import { Button, Input } from '../components/ui';

export default function RegisterCustomer() {
  const { register } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const [busy, setBusy] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      await register({
        ...form,
        location: {
          address: 'Bengaluru (demo)',
          city: 'Bengaluru',
          lat: 12.9716,
          lng: 77.5946,
        },
      });

      push('Account created', 'ok');
      nav('/app');
    } catch (err) {
      push(
        err instanceof Error ? err.message : 'Could not register',
        'err'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="register-page">
      <form
        onSubmit={onSubmit}
        className="register-card"
        aria-label="Customer registration form"
      >
        <Link to="/" className="register-brand">
          FixMate
        </Link>

        <h1 className="register-title">
          Create your account
        </h1>

        <div className="register-fields">
          <Input
            label="Full name"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            autoComplete="name"
            required
          />

          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            autoComplete="email"
            required
          />

          <Input
            label="Phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            autoComplete="tel"
          />

          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => handleChange('password', e.target.value)}
            autoComplete="new-password"
            required
            minLength={6}
          />
        </div>

        <Button
          type="submit"
          className="register-button"
          disabled={busy}
        >
          {busy ? 'Creating…' : 'Get started'}
        </Button>

        <p className="register-text">
          Already have an account?{' '}
          <Link className="register-link" to="/login">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}

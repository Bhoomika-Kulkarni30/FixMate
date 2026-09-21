import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { useToast } from '../hooks/ToastContext';
import { Button, Input } from '../components/ui';

export default function Login() {
  const { login } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();
  const [email, setEmail] = useState('customer@fixmate.demo');
  const [password, setPassword] = useState('FixMate@2026');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await login(email, password);
      push('Welcome back', 'ok');
      nav(user.role === 'admin' ? '/admin' : user.role === 'technician' ? '/tech' : '/app');
    } catch (err) {
      push(err instanceof Error ? err.message : 'Login failed', 'err');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-page">
      <form onSubmit={onSubmit} className="login-card">
        <Link to="/" className="login-brand">FixMate</Link>
        <h1 className="login-title">Sign in</h1>
        <p className="login-description">Demo password is documented in the README.</p>
        <div className="login-fields">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button className="login-button" disabled={busy}>{busy ? 'Signing in…' : 'Continue'}</Button>
        <p className="login-text">New here? <Link className="login-link" to="/register">Create a customer account</Link></p>
        <p className="login-text">Technician? <Link className="login-link" to="/register/technician">Apply</Link></p>
      </form>
    </div>
  );
}


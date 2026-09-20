import { useState, type FormEvent } from 'react';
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

  async function onSubmit(e: FormEvent) {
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
    <div className="flex min-h-svh items-center justify-center bg-bg px-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-sm">
        <Link to="/" className="font-extrabold text-brand">FixMate</Link>
        <h1 className="mt-4 text-2xl font-bold">Sign in</h1>
        <p className="mt-1 text-sm text-muted">Demo password is documented in the README.</p>
        <div className="mt-6 space-y-3">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button className="mt-6 w-full" disabled={busy}>{busy ? 'Signing in…' : 'Continue'}</Button>
        <p className="mt-4 text-center text-sm text-muted">
          New here? <Link className="font-semibold text-brand" to="/register">Create a customer account</Link>
        </p>
        <p className="mt-1 text-center text-sm text-muted">
          Technician? <Link className="font-semibold text-brand" to="/register/technician">Apply</Link>
        </p>
      </form>
    </div>
  );
}

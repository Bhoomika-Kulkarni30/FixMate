import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { useToast } from '../hooks/ToastContext';
import { Button, Input } from '../components/ui';

export default function RegisterCustomer() {
  const { register } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await register({
        ...form,
        location: { address: 'Bengaluru (demo)', city: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
      });
      push('Account created', 'ok');
      nav('/app');
    } catch (err) {
      push(err instanceof Error ? err.message : 'Could not register', 'err');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-bg px-4 py-10">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl border border-line bg-white p-8">
        <Link to="/" className="font-extrabold text-brand">FixMate</Link>
        <h1 className="mt-4 text-2xl font-bold">Create your account</h1>
        <div className="mt-6 space-y-3">
          <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
        </div>
        <Button className="mt-6 w-full" disabled={busy}>{busy ? 'Creating…' : 'Get started'}</Button>
        <p className="mt-4 text-center text-sm text-muted">Already have an account? <Link className="text-brand font-semibold" to="/login">Sign in</Link></p>
      </form>
    </div>
  );
}

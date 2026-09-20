import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { useToast } from '../hooks/ToastContext';
import { Button, Input } from '../components/ui';
import { categoryMeta } from '../utils/format';

const steps = ['Personal', 'Services', 'Experience', 'Qualifications', 'Shop', 'Verification'];

export default function RegisterTechnician() {
  const { register } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    services: [] as string[],
    experienceYears: 1,
    qualifications: '',
    specializations: '',
    shopName: '',
    shopAddress: '',
  });

  function toggle(slug: string) {
    setForm((f) => ({
      ...f,
      services: f.services.includes(slug) ? f.services.filter((s) => s !== slug) : [...f.services, slug],
    }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < 5) {
      setStep(step + 1);
      return;
    }
    setBusy(true);
    try {
      await register(
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          services: form.services,
          experienceYears: form.experienceYears,
          qualifications: form.qualifications.split(',').map((s) => s.trim()).filter(Boolean),
          specializations: form.specializations.split(',').map((s) => s.trim()).filter(Boolean),
          shop: { name: form.shopName, address: form.shopAddress },
          location: { address: form.shopAddress || 'Bengaluru', city: 'Bengaluru', lat: 12.9352, lng: 77.6245 },
        },
        true
      );
      push('Application submitted for demo verification', 'ok');
      nav('/tech');
    } catch (err) {
      push(err instanceof Error ? err.message : 'Could not register', 'err');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-bg px-4 py-10">
      <form onSubmit={onSubmit} className="w-full max-w-lg rounded-3xl border border-line bg-white p-8">
        <Link to="/" className="font-extrabold text-brand">FixMate</Link>
        <h1 className="mt-4 text-2xl font-bold">Technician onboarding</h1>
        <p className="text-sm text-muted">Step {step + 1} of 6 · {steps[step]}</p>
        <div className="mt-4 h-1 rounded-full bg-slate-100">
          <div className="h-1 rounded-full bg-brand" style={{ width: `${((step + 1) / 6) * 100}%` }} />
        </div>
        <div className="mt-6 space-y-3">
          {step === 0 && (
            <>
              <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </>
          )}
          {step === 1 && (
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(categoryMeta).map(([slug, meta]) => (
                <button
                  type="button"
                  key={slug}
                  onClick={() => toggle(slug)}
                  className={`rounded-xl border px-3 py-3 text-left text-sm ${form.services.includes(slug) ? 'border-brand bg-brand-soft' : 'border-line'}`}
                >
                  {meta.label}
                </button>
              ))}
            </div>
          )}
          {step === 2 && (
            <Input label="Years of experience" type="number" min={0} value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: Number(e.target.value) })} />
          )}
          {step === 3 && (
            <>
              <Input label="Qualifications (comma separated)" value={form.qualifications} onChange={(e) => setForm({ ...form, qualifications: e.target.value })} />
              <Input label="Specializations" value={form.specializations} onChange={(e) => setForm({ ...form, specializations: e.target.value })} />
            </>
          )}
          {step === 4 && (
            <>
              <Input label="Shop name (optional)" value={form.shopName} onChange={(e) => setForm({ ...form, shopName: e.target.value })} />
              <Input label="Shop address" value={form.shopAddress} onChange={(e) => setForm({ ...form, shopAddress: e.target.value })} />
            </>
          )}
          {step === 5 && (
            <div className="rounded-xl bg-amber-50 p-4 text-sm">
              <p className="font-semibold">Demo identity verification</p>
              <p className="mt-1 text-muted">We do not collect Aadhaar numbers or identity documents. An admin reviews this demo application as Pending / Verified / Rejected.</p>
            </div>
          )}
        </div>
        <div className="mt-6 flex gap-2">
          {step > 0 && (
            <Button type="button" variant="ghost" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Button className="flex-1" disabled={busy}>{step < 5 ? 'Continue' : busy ? 'Submitting…' : 'Submit application'}</Button>
        </div>
      </form>
    </div>
  );
}


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { useToast } from '../hooks/ToastContext';
import { Button, Input } from '../components/ui';
import { categoryMeta } from '../utils/format';

const steps = [
  'Personal',
  'Services',
  'Experience',
  'Qualifications',
  'Shop',
  'Verification',
];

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
    services: [],
    experienceYears: 1,
    qualifications: '',
    specializations: '',
    shopName: '',
    shopAddress: '',
  });

  function handleChange(field, value) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function toggle(slug) {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(slug)
        ? prev.services.filter((service) => service !== slug)
        : [...prev.services, slug],
    }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    if (busy) return;

    if (step < 5) {
      if (step === 1 && form.services.length === 0) {
        push('Please select at least one service', 'err');
        return;
      }

      setStep((prev) => prev + 1);
      return;
    }

    setBusy(true);

    try {
      await register(
        {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone,
          password: form.password,
          services: form.services,
          experienceYears: Number(form.experienceYears),
          qualifications: form.qualifications
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          specializations: form.specializations
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
          shop: {
            name: form.shopName,
            address: form.shopAddress,
          },
          location: {
            address: form.shopAddress || 'Bengaluru',
            city: 'Bengaluru',
            lat: 12.9352,
            lng: 77.6245,
          },
        },
        true
      );

      push('Application submitted for demo verification', 'ok');
      nav('/tech');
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
    <div className="technician-register-page">
      <form
        onSubmit={onSubmit}
        className="technician-register-card"
        aria-label="Technician registration form"
      >
        <Link to="/" className="technician-register-brand">
          FixMate
        </Link>

        <h1 className="technician-register-title">
          Technician onboarding
        </h1>

        <p className="technician-register-description">
          Step {step + 1} of 6 · {steps[step]}
        </p>

        <div className="technician-progress">
          <div
            className="technician-progress-bar"
            style={{
              width: `${((step + 1) / 6) * 100}%`,
            }}
          />
        </div>

        <div className="technician-fields">
          {step === 0 && (
            <>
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
            </>
          )}

          {step === 1 && (
            <div className="technician-services-grid">
              {Object.entries(categoryMeta).map(([slug, meta]) => (
                <button
                  type="button"
                  key={slug}
                  onClick={() => toggle(slug)}
                  className={`technician-service-option ${
                    form.services.includes(slug) ? 'selected' : ''
                  }`}
                  aria-pressed={form.services.includes(slug)}
                >
                  {meta.label}
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <Input
              label="Years of experience"
              type="number"
              min={0}
              step={1}
              value={form.experienceYears}
              onChange={(e) =>
                handleChange(
                  'experienceYears',
                  Math.max(0, Number(e.target.value))
                )
              }
              required
            />
          )}

          {step === 3 && (
            <>
              <Input
                label="Qualifications (comma separated)"
                value={form.qualifications}
                onChange={(e) =>
                  handleChange('qualifications', e.target.value)
                }
              />

              <Input
                label="Specializations"
                value={form.specializations}
                onChange={(e) =>
                  handleChange('specializations', e.target.value)
                }
              />
            </>
          )}

          {step === 4 && (
            <>
              <Input
                label="Shop name (optional)"
                value={form.shopName}
                onChange={(e) =>
                  handleChange('shopName', e.target.value)
                }
              />

              <Input
                label="Shop address"
                value={form.shopAddress}
                onChange={(e) =>
                  handleChange('shopAddress', e.target.value)
                }
              />
            </>
          )}

          {step === 5 && (
            <div className="verification-box">
              <p className="verification-title">
                Demo identity verification
              </p>

              <p className="verification-description">
                We do not collect Aadhaar numbers or identity documents.
                An admin reviews this demo application as Pending /
                Verified / Rejected.
              </p>
            </div>
          )}
        </div>

        <div className="technician-navigation">
          {step > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep((prev) => prev - 1)}
            >
              Back
            </Button>
          )}

          <Button
            type="submit"
            className="technician-continue-button"
            disabled={busy}
          >
            {step < 5
              ? 'Continue'
              : busy
                ? 'Submitting…'
                : 'Submit application'}
          </Button>
        </div>
      </form>
    </div>
  );
}

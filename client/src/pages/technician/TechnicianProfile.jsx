
import { useEffect, useState } from 'react';
import api from '../../services/api';

const initialProfile = {
  services: [],
  specializations: [],
  experienceYears: 0,
  qualifications: [],
  shop: {
    name: '',
    address: '',
    lat: '',
    lng: '',
  },
  serviceRadiusKm: 12,
  location: {
    lat: 12.9716,
    lng: 77.5946,
  },
  isOnline: false,
};

export default function TechnicianProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadProfile(showLoading = false) {
    try {
      if (showLoading) {
        setRefreshing(true);
      }

      setError('');

      const res = await api.get('/technicians/me');
      const data = res.data?.data ?? res.data;

      if (!data) {
        throw new Error('Technician profile not found.');
      }

      setProfile({
        ...initialProfile,
        ...data,
        services: data.services || [],
        specializations: data.specializations || [],
        qualifications: data.qualifications || [],
        shop: {
          ...initialProfile.shop,
          ...(data.shop || {}),
        },
        location: {
          ...initialProfile.location,
          ...(data.location || {}),
        },
      });

      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to load your profile.'
      );

      return false;
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  function updateField(field, value) {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateShop(field, value) {
    setProfile((current) => ({
      ...current,
      shop: {
        ...current.shop,
        [field]: value,
      },
    }));
  }

  function updateLocation(field, value) {
    setProfile((current) => ({
      ...current,
      location: {
        ...current.location,
        [field]: value,
      },
    }));
  }

  function parseList(value) {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function validateProfile() {
    const experience = Number(profile.experienceYears);
    const radius = Number(profile.serviceRadiusKm);
    const latitude = Number(profile.location.lat);
    const longitude = Number(profile.location.lng);

    if (
      profile.experienceYears === '' ||
      !Number.isFinite(experience) ||
      experience < 0
    ) {
      return 'Enter a valid experience value.';
    }

    if (
      profile.serviceRadiusKm === '' ||
      !Number.isFinite(radius) ||
      radius < 1
    ) {
      return 'Service radius must be at least 1 KM.';
    }

    if (
      profile.location.lat === '' ||
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90
    ) {
      return 'Enter a valid service location latitude.';
    }

    if (
      profile.location.lng === '' ||
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180
    ) {
      return 'Enter a valid service location longitude.';
    }

    const shopLat = profile.shop.lat;
    const shopLng = profile.shop.lng;

    if (
      shopLat !== '' &&
      (!Number.isFinite(Number(shopLat)) ||
        Number(shopLat) < -90 ||
        Number(shopLat) > 90)
    ) {
      return 'Enter a valid shop latitude.';
    }

    if (
      shopLng !== '' &&
      (!Number.isFinite(Number(shopLng)) ||
        Number(shopLng) < -180 ||
        Number(shopLng) > 180)
    ) {
      return 'Enter a valid shop longitude.';
    }

    return '';
  }

  async function saveProfile(event) {
    event.preventDefault();

    const validationError = validateProfile();

    if (validationError) {
      setError(validationError);
      setMessage('');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const payload = {
        services: profile.services,
        specializations: profile.specializations,
        experienceYears: Number(profile.experienceYears),
        qualifications: profile.qualifications,
        shop: {
          ...profile.shop,
          lat:
            profile.shop.lat === ''
              ? undefined
              : Number(profile.shop.lat),
          lng:
            profile.shop.lng === ''
              ? undefined
              : Number(profile.shop.lng),
        },
        serviceRadiusKm: Number(profile.serviceRadiusKm),
        location: {
          lat: Number(profile.location.lat),
          lng: Number(profile.location.lng),
        },
      };

      await api.patch('/technicians/me', payload);

      setMessage('Your profile has been updated successfully.');

      const refreshed = await loadProfile();

      if (!refreshed) {
        setMessage(
          'Profile saved. Refresh the page to see the latest details.'
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update your profile.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleAvailability() {
    try {
      setAvailabilityLoading(true);
      setError('');
      setMessage('');

      const nextStatus = !profile.isOnline;

      const res = await api.patch('/technicians/me/availability', {
        isOnline: nextStatus,
      });

      const data = res.data?.data ?? res.data;

      setProfile((current) => ({
        ...current,
        isOnline: data?.isOnline ?? nextStatus,
      }));

      setMessage(
        nextStatus
          ? 'You are now online.'
          : 'You are now offline.'
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update availability.'
      );
    } finally {
      setAvailabilityLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <p className="muted">Loading technician profile...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">ACCOUNT SETTINGS</p>
          <h1>My Profile</h1>
          <p className="muted">
            Manage your professional information and availability.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadProfile(true)}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div className="ui-card">
          <p style={{ color: 'var(--danger)' }}>{error}</p>
        </div>
      )}

      {message && (
        <div className="ui-card">
          <p style={{ color: 'var(--success)' }}>{message}</p>
        </div>
      )}

      {/* Profile Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <span>Verification</span>
          <strong
            style={{
              display: 'block',
              marginTop: 8,
              textTransform: 'capitalize',
            }}
          >
            {profile.verificationStatus || 'Pending'}
          </strong>
          <small style={{ display: 'block', marginTop: 6 }}>
            Account verification status
          </small>
        </div>

        <div className="stat-card">
          <span>Rating</span>
          <strong style={{ display: 'block', marginTop: 8 }}>
            {Number(profile.ratingAvg || 0).toFixed(1)} / 5
          </strong>
          <small style={{ display: 'block', marginTop: 6 }}>
            {profile.ratingCount || 0} reviews
          </small>
        </div>

        <div className="stat-card">
          <span>Completed Jobs</span>
          <strong style={{ display: 'block', marginTop: 8 }}>
            {profile.completedJobs || 0}
          </strong>
          <small style={{ display: 'block', marginTop: 6 }}>
            Total completed services
          </small>
        </div>
      </div>

      {/* Availability */}
      <div className="ui-card" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2 style={{ margin: '0 0 6px' }}>Availability</h2>
            <p className="muted" style={{ margin: 0 }}>
              Control whether customers can find you for new jobs.
            </p>
          </div>

          <button
            type="button"
            className="ui-btn ui-btn-primary"
            onClick={toggleAvailability}
            disabled={availabilityLoading}
          >
            {availabilityLoading
              ? 'Updating...'
              : profile.isOnline
                ? 'Go Offline'
                : 'Go Online'}
          </button>
        </div>

        <p
          style={{
            marginTop: 14,
            fontWeight: 700,
            color: profile.isOnline ? 'var(--success)' : 'var(--muted)',
          }}
        >
          Currently {profile.isOnline ? 'Online' : 'Offline'}
        </p>
      </div>

      <form onSubmit={saveProfile}>
        {/* Personal Information */}
        <div className="ui-card" style={{ marginBottom: 20 }}>
          <h2>Personal Information</h2>

          <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
            <div>
              <label>Name</label>
              <input
                className="ui-input"
                value={profile.user?.name || ''}
                readOnly
                disabled
              />
            </div>

            <div>
              <label>Phone</label>
              <input
                className="ui-input"
                value={profile.user?.phone || ''}
                readOnly
                disabled
              />
            </div>
          </div>

          <p className="muted" style={{ marginTop: 12 }}>
            Name and phone details are managed through your account.
          </p>
        </div>

        {/* Professional Information */}
        <div className="ui-card" style={{ marginBottom: 20 }}>
          <h2>Professional Information</h2>

          <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
            <div>
              <label>Services</label>
              <input
                className="ui-input"
                value={profile.services.join(', ')}
                onChange={(e) =>
                  updateField('services', parseList(e.target.value))
                }
                placeholder="AC Repair, Washing Machine Repair"
              />
              <p className="muted">
                Separate multiple services with commas.
              </p>
            </div>

            <div>
              <label>Specializations</label>
              <input
                className="ui-input"
                value={profile.specializations.join(', ')}
                onChange={(e) =>
                  updateField(
                    'specializations',
                    parseList(e.target.value)
                  )
                }
                placeholder="AC Installation, Electrical Repairs"
              />
            </div>

            <div>
              <label>Experience (Years)</label>
              <input
                className="ui-input"
                type="number"
                min="0"
                value={profile.experienceYears}
                onChange={(e) =>
                  updateField('experienceYears', e.target.value)
                }
              />
            </div>

            <div>
              <label>Qualifications</label>
              <textarea
                className="ui-input"
                rows="3"
                value={profile.qualifications.join(', ')}
                onChange={(e) =>
                  updateField(
                    'qualifications',
                    parseList(e.target.value)
                  )
                }
                placeholder="ITI, Diploma, Technical Certification"
              />
            </div>

            <div>
              <label>Service Radius (KM)</label>
              <input
                className="ui-input"
                type="number"
                min="1"
                value={profile.serviceRadiusKm}
                onChange={(e) =>
                  updateField('serviceRadiusKm', e.target.value)
                }
              />
            </div>
          </div>
        </div>

        {/* Shop Information */}
        <div className="ui-card" style={{ marginBottom: 20 }}>
          <h2>Shop Information</h2>

          <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
            <div>
              <label>Shop Name</label>
              <input
                className="ui-input"
                value={profile.shop.name || ''}
                onChange={(e) =>
                  updateShop('name', e.target.value)
                }
                placeholder="Enter shop name"
              />
            </div>

            <div>
              <label>Shop Address</label>
              <textarea
                className="ui-input"
                rows="3"
                value={profile.shop.address || ''}
                onChange={(e) =>
                  updateShop('address', e.target.value)
                }
                placeholder="Enter shop address"
              />
            </div>

            <div>
              <label>Shop Latitude</label>
              <input
                className="ui-input"
                type="number"
                step="any"
                value={profile.shop.lat ?? ''}
                onChange={(e) =>
                  updateShop('lat', e.target.value)
                }
                placeholder="Shop latitude"
              />
            </div>

            <div>
              <label>Shop Longitude</label>
              <input
                className="ui-input"
                type="number"
                step="any"
                value={profile.shop.lng ?? ''}
                onChange={(e) =>
                  updateShop('lng', e.target.value)
                }
                placeholder="Shop longitude"
              />
            </div>
          </div>
        </div>

        {/* Service Location */}
        <div className="ui-card" style={{ marginBottom: 20 }}>
          <h2>Service Location</h2>

          <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
            <div>
              <label>Latitude</label>
              <input
                className="ui-input"
                type="number"
                step="any"
                value={profile.location.lat}
                onChange={(e) =>
                  updateLocation('lat', e.target.value)
                }
              />
            </div>

            <div>
              <label>Longitude</label>
              <input
                className="ui-input"
                type="number"
                step="any"
                value={profile.location.lng}
                onChange={(e) =>
                  updateLocation('lng', e.target.value)
                }
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="ui-btn ui-btn-primary"
          disabled={saving}
        >
          {saving ? 'Saving Profile...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}

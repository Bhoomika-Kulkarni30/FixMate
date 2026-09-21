import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const categories = [
  {
    slug: 'electrical',
    name: 'Electrical',
    problems: [
      { slug: 'fan', label: 'Fan not working' },
      { slug: 'switch', label: 'Switch/socket problem' },
      { slug: 'power', label: 'Power issue' },
      { slug: 'wiring', label: 'Wiring issue' },
      { slug: 'other', label: 'Other' },
    ],
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    problems: [
      { slug: 'tap', label: 'Tap repair' },
      { slug: 'drain', label: 'Clogged drain' },
      { slug: 'toilet', label: 'Toilet issue' },
      { slug: 'heater', label: 'Water heater' },
      { slug: 'other', label: 'Other' },
    ],
  },
  {
    slug: 'ac-appliance',
    name: 'AC & Appliance',
    problems: [
      { slug: 'ac-service', label: 'AC service' },
      { slug: 'cooling', label: 'Not cooling' },
      { slug: 'fridge', label: 'Refrigerator repair' },
      { slug: 'washer', label: 'Washing machine' },
      { slug: 'other', label: 'Other' },
    ],
  },
  {
    slug: 'vehicle',
    name: 'Vehicle',
    problems: [
      { slug: 'battery', label: 'Battery issue' },
      { slug: 'puncture', label: 'Puncture' },
      { slug: 'engine', label: 'Engine issue' },
      { slug: 'service', label: 'General service' },
      { slug: 'other', label: 'Other' },
    ],
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    problems: [
      { slug: 'mobile', label: 'Mobile repair' },
      { slug: 'laptop', label: 'Laptop repair' },
      { slug: 'tv', label: 'TV repair' },
      { slug: 'other', label: 'Other' },
    ],
  },
  {
    slug: 'home',
    name: 'Home Maintenance',
    problems: [
      { slug: 'carpentry', label: 'Carpentry' },
      { slug: 'paint', label: 'Painting' },
      { slug: 'lock', label: 'Lock & fittings' },
      { slug: 'other', label: 'Other' },
    ],
  },
  {
    slug: 'other',
    name: 'Other',
    problems: [
      { slug: 'general', label: 'General repair' },
    ],
  },
];

export default function BookService() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    category: 'electrical',
    problemSlug: 'fan',
    problem: 'Fan not working',
    description: '',
    scheduleType: 'now',
    scheduledAt: '',
    address: '',
    city: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const selectedCategory = categories.find(
    (category) => category.slug === form.category
  );

  function handleCategoryChange(e) {
    const categorySlug = e.target.value;

    const category = categories.find(
      (item) => item.slug === categorySlug
    );

    const firstProblem = category?.problems?.[0];

    setForm({
      ...form,
      category: categorySlug,
      problemSlug: firstProblem?.slug || '',
      problem: firstProblem?.label || '',
    });
  }

  function handleProblemChange(e) {
    const problemSlug = e.target.value;

    const problem = selectedCategory?.problems.find(
      (item) => item.slug === problemSlug
    );

    setForm({
      ...form,
      problemSlug,
      problem: problem?.label || '',
    });
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submitRequest(e) {
    e.preventDefault();

    setLoading(true);
    setMessage('');

    try {
      const formData = new FormData();

      // IMPORTANT:
      // category is now the slug expected by catalog.js
      formData.append('category', form.category);

      // IMPORTANT:
      // problemSlug is also sent to the backend
      formData.append('problemSlug', form.problemSlug);

      formData.append('problem', form.problem);
      formData.append('description', form.description);
      formData.append('scheduleType', form.scheduleType);

      if (form.scheduledAt) {
        formData.append('scheduledAt', form.scheduledAt);
      }

      formData.append(
        'location',
        JSON.stringify({
          address: form.address,
          city: form.city,
          source: 'manual',
        })
      );

      const res = await api.post('/service-requests', formData);

      console.log('Service request created:', res.data);

      setMessage(
        `Request submitted successfully. ${
          res.data.matchCount || 0
        } technician(s) found.`
      );

      setTimeout(() => {
        navigate('/app/activity');
      }, 1500);

    } catch (err) {
      console.error('SERVICE REQUEST ERROR:', err);

      setMessage(
        err.response?.data?.message ||
        err.message ||
        'Failed to submit request.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">

      <div className="page-header">
        <div>
          <p className="eyebrow">SERVICE</p>

          <h1>Book a Technician</h1>

          <p className="muted">
            Submit a service request and get connected with an available technician.
          </p>
        </div>
      </div>

      <div className="ui-card">

        <form onSubmit={submitRequest}>

          {/* CATEGORY */}

          <div className="ui-field">
            <span className="ui-label">
              Service Category
            </span>

            <select
              className="ui-input"
              name="category"
              value={form.category}
              onChange={handleCategoryChange}
              required
            >
              {categories.map((category) => (
                <option
                  key={category.slug}
                  value={category.slug}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* PROBLEM */}

          <div className="ui-field">
            <span className="ui-label">
              Problem
            </span>

            <select
              className="ui-input"
              name="problemSlug"
              value={form.problemSlug}
              onChange={handleProblemChange}
              required
            >
              {selectedCategory?.problems.map((problem) => (
                <option
                  key={problem.slug}
                  value={problem.slug}
                >
                  {problem.label}
                </option>
              ))}
            </select>
          </div>

          {/* DESCRIPTION */}

          <div className="ui-field">
            <span className="ui-label">
              Problem Description
            </span>

            <textarea
              className="ui-input"
              name="description"
              rows="5"
              placeholder="Describe the problem..."
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* LOCATION */}

          <div className="form-grid">

            <div className="ui-field">
              <span className="ui-label">
                Address
              </span>

              <input
                className="ui-input"
                name="address"
                placeholder="Service address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ui-field">
              <span className="ui-label">
                City
              </span>

              <input
                className="ui-input"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* SCHEDULE */}

          <div className="ui-field">

            <span className="ui-label">
              When do you need the technician?
            </span>

            <select
              className="ui-input"
              name="scheduleType"
              value={form.scheduleType}
              onChange={handleChange}
            >
              <option value="now">
                As soon as possible
              </option>

              <option value="scheduled">
                Schedule for later
              </option>
            </select>

          </div>

          {form.scheduleType === 'scheduled' && (
            <div className="ui-field">

              <span className="ui-label">
                Scheduled Time
              </span>

              <input
                className="ui-input"
                type="datetime-local"
                name="scheduledAt"
                value={form.scheduledAt}
                onChange={handleChange}
                required
              />

            </div>
          )}

          {/* MESSAGE */}

          {message && (
            <div className="ui-card">
              <p>{message}</p>
            </div>
          )}

          {/* SUBMIT */}

          <button
            className="ui-btn ui-btn-primary"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Submitting...'
              : 'Submit Service Request'}
          </button>

        </form>

      </div>

    </div>
  );
}
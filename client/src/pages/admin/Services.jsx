
import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Services() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
  });

  const [editingSlug, setEditingSlug] = useState('');

  async function loadCategories(isRefresh = false) {
    try {
      setError('');

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const res = await api.get('/admin/categories');
      const data = res.data?.data ?? res.data;

      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load service categories.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'name' && !editingSlug
        ? {
            slug: value
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, ''),
          }
        : {}),
    }));
  }

  function resetForm() {
    setForm({
      name: '',
      slug: '',
      description: '',
    });

    setEditingSlug('');
  }

  function handleEdit(category) {
    setForm({
      name: category.name || '',
      slug: category.slug || '',
      description: category.description || '',
    });

    setEditingSlug(category.slug || '');
    setError('');
    setMessage('');
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.slug.trim()) {
      setError('Category name and slug are required.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const existingCategory = editingSlug
        ? categories.find((category) => category.slug === editingSlug)
        : null;

      const payload = {
        ...form,
        name: form.name.trim(),
        slug: editingSlug || form.slug.trim().toLowerCase(),
        description: form.description.trim(),
        active: existingCategory?.active ?? true,
        problems: existingCategory?.problems ?? [],
      };

      await api.post('/admin/categories', payload);

      setMessage(
        editingSlug
          ? 'Category updated successfully.'
          : 'Category added successfully.'
      );

      resetForm();
      await loadCategories(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save category.'
      );
    } finally {
      setSaving(false);
    }
  }

  function formatProblems(problems) {
    if (!Array.isArray(problems) || problems.length === 0) {
      return 'No problems added';
    }

    return problems
      .map((problem) => problem.label || problem.slug)
      .filter(Boolean)
      .join(', ');
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Services & Categories</h1>
          <p className="muted">
            Manage the service categories available on FixMate.
          </p>
        </div>

        <button
          type="button"
          className="ui-btn ui-btn-ghost"
          onClick={() => loadCategories(true)}
          disabled={loading || refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div
          className="ui-card"
          style={{
            padding: '14px',
            marginBottom: '16px',
            color: '#dc2626',
          }}
        >
          {error}
        </div>
      )}

      {message && (
        <div
          className="ui-card"
          style={{
            padding: '14px',
            marginBottom: '16px',
            color: '#15803d',
          }}
        >
          {message}
        </div>
      )}

      <div className="admin-card" style={{ marginBottom: '24px' }}>
        <div className="admin-card-header">
          <div>
            <h2>{editingSlug ? 'Edit Category' : 'Add New Category'}</h2>
            <p className="muted">
              Enter the category information below.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'grid',
            gap: '16px',
            padding: '20px',
          }}
        >
          <div>
            <label htmlFor="category-name">Category Name</label>
            <input
              id="category-name"
              className="ui-input"
              type="text"
              name="name"
              placeholder="Example: Electrical"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="category-slug">Category Slug</label>
            <input
              id="category-slug"
              className="ui-input"
              type="text"
              name="slug"
              placeholder="Example: electrical"
              value={form.slug}
              onChange={handleChange}
              disabled={Boolean(editingSlug)}
              required
            />
          </div>

          <div>
            <label htmlFor="category-description">Description</label>
            <textarea
              id="category-description"
              className="ui-input"
              name="description"
              rows="3"
              placeholder="Describe this service category..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="submit"
              className="ui-btn ui-btn-primary"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : editingSlug
                  ? 'Update Category'
                  : 'Add Category'}
            </button>

            {editingSlug && (
              <button
                type="button"
                className="ui-btn ui-btn-ghost"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>Existing Categories</h2>
            <p className="muted">
              {categories.length} category(s) available
            </p>
          </div>
        </div>

        {loading ? (
          <div className="admin-empty">
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="admin-empty">
            No service categories found.
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Slug</th>
                  <th>Description</th>
                  <th>Problems</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr key={category._id || category.slug}>
                    <td>
                      <strong>{category.name || 'N/A'}</strong>
                    </td>

                    <td>{category.slug || 'N/A'}</td>

                    <td>
                      {category.description || 'No description'}
                    </td>

                    <td>
                      <div>
                        <strong>
                          {category.problems?.length || 0}
                        </strong>
                        <p className="muted">
                          {formatProblems(category.problems)}
                        </p>
                      </div>
                    </td>

                    <td>
                      <span className="role-badge">
                        {category.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="ui-btn ui-btn-ghost"
                        onClick={() => handleEdit(category)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

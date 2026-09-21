import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Warranties() {
  const [warranties, setWarranties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    productName: '',
    brand: '',
    purchaseDate: '',
    expiryDate: '',
    invoiceNumber: '',
  });

  async function loadWarranties() {
    try {
      const res = await api.get('/warranties');
      setWarranties(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWarranties();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function addWarranty(e) {
    e.preventDefault();

    try {
      await api.post('/warranties', form);

      setForm({
        productName: '',
        brand: '',
        purchaseDate: '',
        expiryDate: '',
        invoiceNumber: '',
      });

      loadWarranties();
    } catch (err) {
      alert(err.message);
    }
  }

  async function deleteWarranty(id) {
    try {
      await api.delete(`/warranties/${id}`);
      setWarranties(warranties.filter((item) => item._id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">FIXMATE</p>
          <h1>Warranties</h1>
          <p className="muted">
            Store your product warranty and bill information.
          </p>
        </div>
      </div>

      <div className="ui-card">
        <h2>Add Warranty</h2>

        <form onSubmit={addWarranty}>
          <div className="form-grid">
            <input
              className="ui-input"
              name="productName"
              placeholder="Product name"
              value={form.productName}
              onChange={handleChange}
              required
            />

            <input
              className="ui-input"
              name="brand"
              placeholder="Brand"
              value={form.brand}
              onChange={handleChange}
              required
            />

            <input
              className="ui-input"
              type="date"
              name="purchaseDate"
              value={form.purchaseDate}
              onChange={handleChange}
              required
            />

            <input
              className="ui-input"
              type="date"
              name="expiryDate"
              value={form.expiryDate}
              onChange={handleChange}
              required
            />

            <input
              className="ui-input"
              name="invoiceNumber"
              placeholder="Invoice / Bill number"
              value={form.invoiceNumber}
              onChange={handleChange}
            />
          </div>

          <button className="ui-btn ui-btn-primary" type="submit">
            Add Warranty
          </button>
        </form>
      </div>

      <div className="ui-card">
        <h2>My Warranty Cards</h2>

        {loading && <p className="muted">Loading...</p>}

        {!loading && warranties.length === 0 && (
          <p className="muted">No warranty cards added yet.</p>
        )}

        <div className="stats-grid">
          {warranties.map((warranty) => (
            <div className="stat-card" key={warranty._id}>
              <span>{warranty.brand}</span>

              <strong>{warranty.productName}</strong>

              <small>
                Purchase: {new Date(warranty.purchaseDate).toLocaleDateString()}
              </small>

              <small>
                Expires: {new Date(warranty.expiryDate).toLocaleDateString()}
              </small>

              {warranty.invoiceNumber && (
                <small>Bill: {warranty.invoiceNumber}</small>
              )}

              <button
                className="ui-btn"
                onClick={() => deleteWarranty(warranty._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
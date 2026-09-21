export const categoryMeta = {
  electrical: { label: 'Electrical' },
  plumbing: { label: 'Plumbing' },
  appliance: { label: 'AC & Appliance' },
  vehicle: { label: 'Vehicle' },
  electronics: { label: 'Electronics' },
  maintenance: { label: 'Home Maintenance' },
};

export function money(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN')}`;
}

export function dateLabel(value) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('en-IN');
}

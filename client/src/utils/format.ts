export function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export function daysRemaining(date: string) {
  return Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatMoney(n: number) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

export function statusLabel(s: string) {
  return s.replaceAll('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export const FLOW = ['requested', 'accepted', 'on_the_way', 'arrived', 'repairing', 'completed'] as const;

export const categoryMeta: Record<string, { label: string; hint: string }> = {
  electrical: { label: 'Electrical', hint: 'Fans, wiring, power' },
  plumbing: { label: 'Plumbing', hint: 'Taps, drains, toilets' },
  'ac-appliance': { label: 'AC & Appliance', hint: 'Cooling and appliances' },
  vehicle: { label: 'Vehicle', hint: 'Roadside and garage' },
  electronics: { label: 'Electronics', hint: 'Phones, laptops, TVs' },
  home: { label: 'Home Maintenance', hint: 'Fittings and upkeep' },
  other: { label: 'Other', hint: 'General repairs' },
};

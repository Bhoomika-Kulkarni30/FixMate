export const CATEGORIES = [
  {
    slug: 'electrical',
    name: 'Electrical',
    description: 'Fans, wiring, switches and power issues',
    problems: [
      { slug: 'fan', label: 'Fan not working', min: 150, max: 400 },
      { slug: 'switch', label: 'Switch/socket problem', min: 100, max: 350 },
      { slug: 'power', label: 'Power issue', min: 200, max: 600 },
      { slug: 'wiring', label: 'Wiring issue', min: 250, max: 800 },
      { slug: 'other', label: 'Other', min: 150, max: 500 },
    ],
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    description: 'Taps, drains, toilets and water supply',
    problems: [
      { slug: 'tap', label: 'Tap repair', min: 100, max: 350 },
      { slug: 'drain', label: 'Clogged drain', min: 150, max: 450 },
      { slug: 'toilet', label: 'Toilet issue', min: 150, max: 500 },
      { slug: 'heater', label: 'Water heater', min: 250, max: 700 },
      { slug: 'other', label: 'Other', min: 120, max: 400 },
    ],
  },
  {
    slug: 'ac-appliance',
    name: 'AC & Appliance',
    description: 'AC servicing, fridges and home appliances',
    problems: [
      { slug: 'ac-service', label: 'AC service', min: 300, max: 800 },
      { slug: 'cooling', label: 'Not cooling', min: 400, max: 1200 },
      { slug: 'fridge', label: 'Refrigerator repair', min: 350, max: 900 },
      { slug: 'washer', label: 'Washing machine', min: 300, max: 800 },
      { slug: 'other', label: 'Other', min: 250, max: 700 },
    ],
  },
  {
    slug: 'vehicle',
    name: 'Vehicle',
    description: 'Two-wheeler and car roadside repairs',
    problems: [
      { slug: 'battery', label: 'Battery issue', min: 200, max: 600 },
      { slug: 'puncture', label: 'Puncture', min: 80, max: 250 },
      { slug: 'engine', label: 'Engine issue', min: 400, max: 1500 },
      { slug: 'service', label: 'General service', min: 300, max: 900 },
      { slug: 'other', label: 'Other', min: 200, max: 700 },
    ],
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    description: 'Mobiles, laptops, TVs and gadgets',
    problems: [
      { slug: 'mobile', label: 'Mobile repair', min: 200, max: 1500 },
      { slug: 'laptop', label: 'Laptop repair', min: 400, max: 2000 },
      { slug: 'tv', label: 'TV repair', min: 350, max: 1200 },
      { slug: 'other', label: 'Other', min: 200, max: 800 },
    ],
  },
  {
    slug: 'home',
    name: 'Home Maintenance',
    description: 'Carpentry, painting and general upkeep',
    problems: [
      { slug: 'carpentry', label: 'Carpentry', min: 250, max: 900 },
      { slug: 'paint', label: 'Painting', min: 400, max: 2000 },
      { slug: 'lock', label: 'Lock & fittings', min: 150, max: 500 },
      { slug: 'other', label: 'Other', min: 200, max: 700 },
    ],
  },
  {
    slug: 'other',
    name: 'Other',
    description: 'Anything else that needs a skilled technician',
    problems: [{ slug: 'general', label: 'General repair', min: 150, max: 600 }],
  },
];

export function findCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function findProblem(categorySlug, problemSlug) {
  const cat = findCategory(categorySlug);
  return cat?.problems.find((p) => p.slug === problemSlug);
}

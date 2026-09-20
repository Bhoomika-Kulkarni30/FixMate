import { connectDb } from './config/db.js';
import { env } from './config/env.js';
import { CATEGORIES } from './data/catalog.js';
import { User } from './models/User.js';
import { TechnicianProfile } from './models/TechnicianProfile.js';
import { Product } from './models/Product.js';
import { ServiceRequest } from './models/ServiceRequest.js';
import { ServiceHistory } from './models/ServiceHistory.js';
import { Review } from './models/Review.js';
import { Notification } from './models/Notification.js';
import { Payment } from './models/Payment.js';
import { Complaint } from './models/Complaint.js';
import { Category } from './models/Category.js';
import { DocumentFile } from './models/Document.js';

const DEMO_PASSWORD = 'FixMate@2026';

async function seed() {
  await connectDb();
  await Promise.all([
    User.deleteMany({}),
    TechnicianProfile.deleteMany({}),
    Product.deleteMany({}),
    ServiceRequest.deleteMany({}),
    ServiceHistory.deleteMany({}),
    Review.deleteMany({}),
    Notification.deleteMany({}),
    Payment.deleteMany({}),
    Complaint.deleteMany({}),
    Category.deleteMany({}),
    DocumentFile.deleteMany({}),
  ]);

  await Category.insertMany(CATEGORIES.map((c) => ({ ...c, active: true })));

  const customer = await User.create({
    name: 'Aarav Mehta',
    email: 'customer@fixmate.demo',
    password: DEMO_PASSWORD,
    phone: '9876543210',
    role: 'customer',
    location: { address: '12, Indiranagar 12th Main', city: 'Bengaluru', lat: 12.9784, lng: 77.6408 },
    savedAddresses: [
      { label: 'Home', address: '12, Indiranagar 12th Main', city: 'Bengaluru', lat: 12.9784, lng: 77.6408 },
      { label: 'Office', address: 'Koramangala 5th Block', city: 'Bengaluru', lat: 12.9352, lng: 77.6245 },
    ],
  });

  const techUser = await User.create({
    name: 'Rajesh Kumar',
    email: 'technician@fixmate.demo',
    password: DEMO_PASSWORD,
    phone: '9123456780',
    role: 'technician',
    location: { address: 'HSR Layout', city: 'Bengaluru', lat: 12.9121, lng: 77.6446 },
  });

  const tech2 = await User.create({
    name: 'Priya Nair',
    email: 'priya.tech@fixmate.demo',
    password: DEMO_PASSWORD,
    phone: '9988776655',
    role: 'technician',
    location: { address: 'Jayanagar', city: 'Bengaluru', lat: 12.925, lng: 77.5938 },
  });

  const admin = await User.create({
    name: 'FixMate Admin',
    email: 'admin@fixmate.demo',
    password: DEMO_PASSWORD,
    phone: '9000000000',
    role: 'admin',
  });

  const profile1 = await TechnicianProfile.create({
    user: techUser._id,
    services: ['electrical', 'electronics', 'home'],
    specializations: ['Electrical', 'Fan Repair', 'Wiring'],
    experienceYears: 6,
    qualifications: ['ITI Electrical', 'Safety certified'],
    shop: { name: 'Kumar Electricals', address: 'HSR Layout Sector 4', lat: 12.9121, lng: 77.6446 },
    verificationStatus: 'verified',
    verificationMeta: { method: 'demo', label: 'Demo identity check (no Aadhaar stored)', submittedAt: new Date(), reviewedAt: new Date() },
    isOnline: true,
    serviceRadiusKm: 14,
    location: { lat: 12.9121, lng: 77.6446 },
    ratingAvg: 4.8,
    ratingCount: 18,
    completedJobs: 326,
  });

  await TechnicianProfile.create({
    user: tech2._id,
    services: ['plumbing', 'ac-appliance', 'home'],
    specializations: ['AC servicing', 'Tap repair'],
    experienceYears: 4,
    qualifications: ['Diploma in Mechanical'],
    shop: { name: 'CoolFix Point', address: 'Jayanagar 4th Block' },
    verificationStatus: 'pending',
    verificationMeta: { method: 'demo', label: 'Demo identity check (no Aadhaar stored)', submittedAt: new Date() },
    isOnline: false,
    location: { lat: 12.925, lng: 77.5938 },
    ratingAvg: 4.6,
    ratingCount: 9,
    completedJobs: 140,
  });

  const fridge = await Product.create({
    customer: customer._id,
    name: 'LG Refrigerator',
    brand: 'LG',
    category: 'ac-appliance',
    purchaseDate: new Date('2025-09-08'),
    purchasePrice: 28500,
    warrantyDurationMonths: 12,
    warrantyExpiry: new Date('2026-10-08'),
  });

  const samsung = await Product.create({
    customer: customer._id,
    name: 'Samsung Refrigerator',
    brand: 'Samsung',
    category: 'ac-appliance',
    purchaseDate: new Date('2024-08-12'),
    purchasePrice: 32000,
    warrantyDurationMonths: 24,
    warrantyExpiry: new Date('2026-08-12'),
  });

  await Product.create({
    customer: customer._id,
    name: 'Crompton Ceiling Fan',
    brand: 'Crompton',
    category: 'electrical',
    purchaseDate: new Date('2022-01-15'),
    purchasePrice: 2200,
    warrantyDurationMonths: 24,
    warrantyExpiry: new Date('2024-01-15'),
  });

  const completed = await ServiceRequest.create({
    customer: customer._id,
    technician: techUser._id,
    product: samsung._id,
    category: 'ac-appliance',
    problemSlug: 'cooling',
    problem: 'Cooling issue',
    description: 'Fridge not cooling evenly.',
    location: customer.location,
    status: 'completed',
    estimatedPriceMin: 350,
    estimatedPriceMax: 900,
    finalPrice: 350,
    timeline: [
      { status: 'requested', at: new Date('2026-09-15T09:00:00') },
      { status: 'accepted', at: new Date('2026-09-15T09:04:00') },
      { status: 'completed', at: new Date('2026-09-15T11:20:00') },
    ],
  });

  await ServiceHistory.create({
    serviceRequest: completed._id,
    customer: customer._id,
    technician: techUser._id,
    product: samsung._id,
    serviceType: 'ac-appliance',
    problem: 'Cooling issue',
    amount: 350,
    status: 'completed',
    rating: 5,
    completedAt: new Date('2026-09-15T11:20:00'),
  });

  await Review.create({
    rating: 5,
    review: 'Reached on time and explained the issue clearly.',
    customer: customer._id,
    technician: techUser._id,
    serviceRequest: completed._id,
  });

  await Payment.create({
    serviceRequest: completed._id,
    customer: customer._id,
    amount: 350,
    method: 'upi',
    status: 'paid',
  });

  await Notification.create([
    {
      user: customer._id,
      title: '2 warranties expiring soon',
      body: 'LG Refrigerator warranty expires in 18 days.',
      type: 'warranty',
    },
    {
      user: customer._id,
      title: 'Service completed',
      body: 'Cooling issue · Rajesh Kumar · ₹350',
      type: 'status',
      meta: { requestId: completed._id },
    },
    {
      user: techUser._id,
      title: 'You are verified',
      body: 'You can go online and accept nearby jobs.',
      type: 'verification',
    },
  ]);

  console.log('Seeded FixMate demo data');
  console.log('Demo password:', DEMO_PASSWORD);
  console.log('Customer: customer@fixmate.demo');
  console.log('Technician: technician@fixmate.demo');
  console.log('Admin: admin@fixmate.demo');
  console.log('Mongo:', env.mongoUri);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

export type Role = 'customer' | 'technician' | 'admin';

export type User = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  avatar?: string;
  location?: { address?: string; city?: string; lat?: number; lng?: number };
  savedAddresses?: { _id?: string; label?: string; address?: string; city?: string; lat?: number; lng?: number }[];
};

export type TechnicianProfile = {
  _id: string;
  user: User | string;
  services: string[];
  specializations: string[];
  experienceYears: number;
  qualifications: string[];
  shop?: { name?: string; address?: string };
  verificationStatus: 'pending' | 'verified' | 'rejected';
  isOnline: boolean;
  serviceRadiusKm: number;
  location?: { lat: number; lng: number };
  ratingAvg: number;
  ratingCount: number;
  completedJobs: number;
};

export type Category = {
  slug: string;
  name: string;
  description?: string;
  problems: { slug: string; label: string; min: number; max: number }[];
};

export type Product = {
  _id: string;
  name: string;
  brand: string;
  category: string;
  purchaseDate: string;
  purchasePrice: number;
  warrantyDurationMonths: number;
  warrantyExpiry: string;
  status?: 'active' | 'expiring' | 'expired';
  notes?: string;
};

export type DocItem = {
  _id: string;
  type: 'bill' | 'warranty' | 'service';
  originalName: string;
  mimeType: string;
  size: number;
  product?: { _id: string; name: string; brand: string };
  createdAt: string;
};

export type ServiceRequest = {
  _id: string;
  customer: User;
  technician?: User | null;
  product?: Product | null;
  category: string;
  problem: string;
  description?: string;
  photos?: string[];
  location: { address?: string; city?: string; lat?: number; lng?: number };
  scheduleType: 'now' | 'scheduled';
  scheduledAt?: string;
  status: 'requested' | 'accepted' | 'on_the_way' | 'arrived' | 'repairing' | 'completed' | 'cancelled';
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  finalPrice?: number;
  additionalCharges?: number;
  additionalNote?: string;
  additionalApproved?: boolean;
  timeline: { status: string; at: string }[];
  distanceKm?: number;
  createdAt: string;
};

export type NotificationItem = {
  _id: string;
  title: string;
  body: string;
  type: string;
  read: boolean;
  createdAt: string;
  meta?: { requestId?: string };
};

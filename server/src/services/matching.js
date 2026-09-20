import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { haversineKm } from '../utils/geo.js';

export async function findEligibleTechnicians({ category, lat, lng }) {
  const profiles = await TechnicianProfile.find({
    verificationStatus: 'verified',
    isOnline: true,
    services: category,
  }).populate('user', 'name avatar phone location');

  return profiles
    .map((p) => {
      const distanceKm = haversineKm(lat, lng, p.location?.lat, p.location?.lng);
      return { profile: p, distanceKm };
    })
    .filter((item) => item.distanceKm != null && item.distanceKm <= (item.profile.serviceRadiusKm || 12))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

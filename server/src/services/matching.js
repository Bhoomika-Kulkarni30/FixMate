import { TechnicianProfile } from '../models/TechnicianProfile.js';

export async function findEligibleTechnicians({ category, lat, lng }) {
  const profiles = await TechnicianProfile.find({
    verificationStatus: 'verified',
    isOnline: true,
    services: category,
  }).populate('user', 'name avatar phone location');

  return profiles;
}

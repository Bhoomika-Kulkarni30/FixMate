import { verifyToken } from '../utils/jwt.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) throw new ApiError(401, 'Please sign in to continue.');
  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) throw new ApiError(401, 'Account is unavailable.');
    req.user = user;
    next();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(401, 'Session expired. Please sign in again.');
  }
});

export function authorize(...roles) {
  return (req, res, next) => {
    console.log('USER ROLE:', req.user?.role);
console.log('ALLOWED ROLES:', roles);
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, 'You do not have access to this resource.'));
    }
    next();
  };
}

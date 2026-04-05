import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getAuthTokenFromCookies } from '../utils/authCookie.js';
import { serializeUser } from '../utils/serializers.js';

export const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
  const token = getAuthTokenFromCookies(req) || bearerToken;

  if (!token) {
    throw new AppError('Unauthorized: token missing', 401);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError('Unauthorized: invalid token', 401);
  }

  const user = await User.findById(decoded.id).select('-password');

  if (!user) {
    throw new AppError('Unauthorized: user not found', 401);
  }

  req.user = serializeUser(user);

  next();
});

export const authorize = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('Unauthorized', 401));
  }

  if (!roles.includes(req.user.role)) {
    return next(new AppError('Forbidden: insufficient permissions', 403));
  }

  next();
};

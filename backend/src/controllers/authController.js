import { body } from 'express-validator';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { clearAuthCookie, setAuthCookie } from '../utils/authCookie.js';
import { serializeUser } from '../utils/serializers.js';
import { signToken } from '../utils/token.js';

export const registerValidation = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const normalizedEmail = email.toLowerCase();

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError('Email already in use', 409);
  }

  const newUser = await User.create({
    name,
    email: normalizedEmail,
    password,
    role: 'user'
  });

  const safeUser = serializeUser(newUser);

  const token = signToken(safeUser);
  setAuthCookie(res, token);

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: { user: safeUser, token }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = email.toLowerCase();

  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const safeUser = serializeUser(user);

  const token = signToken(safeUser);
  setAuthCookie(res, token);

  res.json({
    success: true,
    message: 'Login successful',
    data: { user: safeUser, token }
  });
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);

  res.json({
    success: true,
    message: 'Logout successful'
  });
});

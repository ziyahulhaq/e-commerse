import { body } from 'express-validator';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { serializeUser } from '../utils/serializers.js';

export const updateProfileValidation = [
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Name is too short'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const getProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const user = await User.findById(req.user.id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  const nextEmail = (email || user.email).toLowerCase();
  const emailInUse = await User.findOne({ _id: { $ne: req.user.id }, email: nextEmail });
  if (emailInUse) {
    throw new AppError('Email already in use', 409);
  }

  user.name = name || user.name;
  user.email = nextEmail;
  if (password) {
    user.password = password;
  }
  await user.save();

  res.json({ success: true, data: serializeUser(user) });
});

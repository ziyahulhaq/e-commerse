import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { body, param } from 'express-validator';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product, { buildRatingSummary } from '../models/Product.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { serializeUser } from '../utils/serializers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${unique}${ext}`);
  }
});

export const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      cb(new AppError('Only image files are allowed', 400));
      return;
    }
    cb(null, true);
  },
  limits: { fileSize: 2 * 1024 * 1024 }
});

export const updateUserRoleValidation = [
  param('id').isMongoId().withMessage('Valid user id is required'),
  body('role').isIn(['user', 'admin']).withMessage('Role must be user or admin')
];

export const userIdValidation = [param('id').isMongoId().withMessage('Valid user id is required')];

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });

  res.json({ success: true, data: users.map((user) => serializeUser(user)) });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  user.role = req.body.role;
  await user.save();

  res.json({
    success: true,
    data: serializeUser(user)
  });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const targetUser = await User.findById(req.params.id);

  if (!targetUser) {
    throw new AppError('User not found', 404);
  }

  if (targetUser.email === 'admin@example.com') {
    throw new AppError('Default admin user cannot be deleted', 400);
  }

  const impactedProducts = await Product.find({ 'reviews.user': targetUser._id });
  for (const product of impactedProducts) {
    product.reviews = product.reviews.filter((review) => String(review.user) !== String(targetUser._id));
    product.rating_summary = buildRatingSummary(product.reviews);
    await product.save();
  }

  await Cart.deleteOne({ user: targetUser._id });
  await Order.deleteMany({ user: targetUser._id });
  await User.findByIdAndDelete(targetUser._id);

  res.json({ success: true, message: 'User deleted' });
});

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('Image file is required', 400);
  }

  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.status(201).json({ success: true, data: { image_url: url } });
});

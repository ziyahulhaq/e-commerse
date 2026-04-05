import { body } from 'express-validator';
import Product, { buildRatingSummary } from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';

export const addReviewValidation = [
  body('product_id').isMongoId().withMessage('Valid product id is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().isLength({ min: 2 }).withMessage('Comment is required')
];

export const addReview = asyncHandler(async (req, res) => {
  const { product_id, rating, comment } = req.body;
  const product = await Product.findById(product_id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const existing = product.reviews.find((review) => String(review.user) === String(req.user.id));

  if (existing) {
    existing.rating = Number(rating);
    existing.comment = comment;
    product.rating_summary = buildRatingSummary(product.reviews);
    await product.save();

    return res.json({
      success: true,
      data: {
        id: String(existing._id),
        product_id,
        user_id: req.user.id,
        rating: Number(existing.rating),
        comment: existing.comment
      },
      message: 'Review updated'
    });
  }

  product.reviews.push({
    user: req.user.id,
    user_name: req.user.name,
    rating: Number(rating),
    comment
  });
  product.rating_summary = buildRatingSummary(product.reviews);
  await product.save();

  const review = product.reviews[product.reviews.length - 1];

  res.status(201).json({
    success: true,
    data: {
      id: String(review._id),
      product_id,
      user_id: req.user.id,
      rating: Number(review.rating),
      comment: review.comment
    },
    message: 'Review added'
  });
});

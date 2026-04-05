import { body, param } from 'express-validator';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';

export const addToCartValidation = [
  body('product_id').isMongoId().withMessage('Valid product id is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
];

export const updateCartValidation = [
  param('id').isMongoId().withMessage('Valid cart id is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
];

export const cartIdValidation = [param('id').isMongoId().withMessage('Valid cart id is required')];

export const addToCart = asyncHandler(async (req, res) => {
  const { product_id, quantity } = req.body;
  const qty = Number(quantity);

  const product = await Product.findById(product_id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) {
    cart = await Cart.create({ user: req.user.id, items: [] });
  }

  const existing = cart.items.find((item) => String(item.product) === product_id);

  if (existing) {
    const newQuantity = Number(existing.quantity) + qty;
    if (newQuantity > product.stock) {
      throw new AppError('Insufficient stock for requested quantity', 400);
    }

    existing.quantity = newQuantity;
    await cart.save();

    return res.status(201).json({
      success: true,
      data: {
        id: String(existing._id),
        user_id: req.user.id,
        product_id,
        quantity: existing.quantity
      }
    });
  }

  if (qty > product.stock) {
    throw new AppError('Insufficient stock', 400);
  }

  cart.items.push({
    product: product._id,
    quantity: qty
  });
  await cart.save();

  const cartItem = cart.items[cart.items.length - 1];

  res.status(201).json({
    success: true,
    data: {
      id: String(cartItem._id),
      user_id: req.user.id,
      product_id,
      quantity: cartItem.quantity
    }
  });
});

export const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
  const items = (cart?.items || [])
    .map((item) =>
      item.product
        ? {
            id: String(item._id),
            quantity: Number(item.quantity),
            product_id: String(item.product._id),
            name: item.product.name,
            price: Number(item.product.price),
            stock: Number(item.product.stock),
            image_url: item.product.image_url || null
          }
        : null
    )
    .filter(Boolean);

  const total = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

  res.json({
    success: true,
    data: {
      items,
      total
    }
  });
});

export const updateCartQuantity = asyncHandler(async (req, res) => {
  const qty = Number(req.body.quantity);
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
  const cartItem = cart?.items.id(req.params.id);

  if (!cartItem) {
    throw new AppError('Cart item not found', 404);
  }

  const product = cartItem.product || (await Product.findById(cartItem.product));

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (qty > Number(product.stock)) {
    throw new AppError('Insufficient stock', 400);
  }

  cartItem.quantity = qty;
  await cart.save();

  res.json({
    success: true,
    data: {
      id: String(cartItem._id),
      product_id: String(product._id),
      quantity: Number(cartItem.quantity)
    }
  });
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });
  const cartItem = cart?.items.id(req.params.id);

  if (!cartItem) {
    throw new AppError('Cart item not found', 404);
  }

  cart.items.pull(req.params.id);
  await cart.save();

  res.json({ success: true, message: 'Item removed from cart' });
});

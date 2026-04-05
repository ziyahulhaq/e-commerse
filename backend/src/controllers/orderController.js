import { body, param } from 'express-validator';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { serializeOrder } from '../utils/serializers.js';

export const createOrderValidation = [
  body('payment_method')
    .optional()
    .isIn(['mock', 'stripe'])
    .withMessage('payment_method must be mock or stripe')
];

export const updateOrderStatusValidation = [
  param('id').isMongoId().withMessage('Valid order id is required'),
  body('status')
    .isIn(['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status')
];

export const createOrder = asyncHandler(async (req, res) => {
  const paymentMethod = req.body.payment_method || 'mock';
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    throw new AppError('Cart is empty', 400);
  }

  let total = 0;
  for (const item of cart.items) {
    const product = item.product;
    if (!product) {
      throw new AppError('A cart product was not found', 400);
    }

    if (Number(item.quantity) > Number(product.stock)) {
      throw new AppError(`Insufficient stock for product ${product.name}`, 400);
    }

    total += Number(product.price) * Number(item.quantity);
  }

  const order = await Order.create({
    user: req.user.id,
    items: cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image_url: item.product.image_url || null,
      quantity: Number(item.quantity),
      price: Number(item.product.price)
    })),
    total_price: Number(total.toFixed(2)),
    status: paymentMethod === 'mock' ? 'paid' : 'pending',
    payment_method: paymentMethod
  });

  for (const item of cart.items) {
    const product = await Product.findById(item.product._id);
    if (!product) {
      throw new AppError('Product not found during checkout', 400);
    }

    product.stock = Number(product.stock) - Number(item.quantity);
    await product.save();
  }

  cart.items = [];
  await cart.save();

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: serializeOrder(order)
  });
});

export const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  const mapped = orders.map((order) => serializeOrder(order));

  res.json({ success: true, data: mapped });
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  const mapped = orders.map((order) => serializeOrder(order, { includeUser: true }));

  res.json({ success: true, data: mapped });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    throw new AppError('Order not found', 404);
  }

  order.status = req.body.status;
  await order.save();

  res.json({ success: true, data: serializeOrder(order) });
});

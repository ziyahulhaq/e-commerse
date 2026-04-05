import { body, param } from 'express-validator';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';
import { serializeProduct } from '../utils/serializers.js';

export const productIdValidation = [param('id').isMongoId().withMessage('Valid product id is required')];

export const productValidation = [
  body('name').trim().isLength({ min: 2 }).withMessage('Product name is required'),
  body('description').trim().isLength({ min: 5 }).withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be 0 or more'),
  body('image_url').optional({ values: 'falsy' }).isURL().withMessage('Image URL must be valid')
];

export const getProducts = asyncHandler(async (req, res) => {
  const {
    search = '',
    category,
    minPrice,
    maxPrice,
    page = 1,
    limit = 10,
    sort = 'created_at',
    order = 'desc'
  } = req.query;

  const safeSortMap = {
    name: 'name',
    price: 'price',
    created_at: 'createdAt',
    stock: 'stock'
  };
  const safeSort = safeSortMap[sort] || 'createdAt';
  const safeOrder = order?.toLowerCase() === 'asc' ? 'asc' : 'desc';
  const filters = {};

  if (search) {
    filters.name = { $regex: String(search), $options: 'i' };
  }

  if (category) {
    filters.category = category;
  }

  if (minPrice || maxPrice) {
    filters.price = {};
    if (minPrice) filters.price.$gte = Number(minPrice);
    if (maxPrice) filters.price.$lte = Number(maxPrice);
  }

  const pageNum = Math.max(Number(page), 1);
  const limitNum = Math.min(Math.max(Number(limit), 1), 1000);
  const total = await Product.countDocuments(filters);
  const offset = (pageNum - 1) * limitNum;
  const paged = await Product.find(filters)
    .sort({ [safeSort]: safeOrder === 'asc' ? 1 : -1 })
    .skip(offset)
    .limit(limitNum);

  res.json({
    success: true,
    data: {
      items: paged.map((product) => serializeProduct(product)),
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    }
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  res.json({
    success: true,
    data: serializeProduct(product, { includeReviews: true })
  });
});

export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock, image_url } = req.body;

  const newProduct = await Product.create({
    name,
    description,
    price: Number(price),
    category,
    stock: Number(stock),
    image_url: image_url || null
  });

  res.status(201).json({ success: true, data: serializeProduct(newProduct) });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock, image_url } = req.body;

  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  product.name = name;
  product.description = description;
  product.price = Number(price);
  product.category = category;
  product.stock = Number(stock);
  product.image_url = image_url || null;
  await product.save();

  res.json({ success: true, data: serializeProduct(product) });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  await Cart.updateMany({}, { $pull: { items: { product: req.params.id } } });

  res.json({ success: true, message: 'Product deleted' });
});

import { Router } from 'express';
import {
  addToCart,
  addToCartValidation,
  cartIdValidation,
  getCart,
  removeCartItem,
  updateCartQuantity,
  updateCartValidation
} from '../controllers/cartController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.post('/', addToCartValidation, validateRequest, addToCart);
router.get('/', getCart);
router.put('/:id', updateCartValidation, validateRequest, updateCartQuantity);
router.delete('/:id', cartIdValidation, validateRequest, removeCartItem);

export default router;

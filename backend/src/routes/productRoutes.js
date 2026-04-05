import { Router } from 'express';
import {
  getProducts,
  getProductById,
  productIdValidation
} from '../controllers/productController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', productIdValidation, validateRequest, getProductById);

export default router;

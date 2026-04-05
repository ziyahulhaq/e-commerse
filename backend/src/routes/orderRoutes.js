import { Router } from 'express';
import {
  createOrder,
  createOrderValidation,
  getUserOrders
} from '../controllers/orderController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.post('/', createOrderValidation, validateRequest, createOrder);
router.get('/user', getUserOrders);

export default router;

import { Router } from 'express';
import {
  deleteProduct,
  productIdValidation,
  productValidation,
  createProduct,
  updateProduct
} from '../controllers/productController.js';
import {
  deleteUser,
  getUsers,
  updateUserRole,
  updateUserRoleValidation,
  upload,
  uploadImage,
  userIdValidation
} from '../controllers/adminController.js';
import {
  getAllOrders,
  updateOrderStatus,
  updateOrderStatusValidation
} from '../controllers/orderController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.post('/products', productValidation, validateRequest, createProduct);
router.put('/products/:id', [...productIdValidation, ...productValidation], validateRequest, updateProduct);
router.delete('/products/:id', productIdValidation, validateRequest, deleteProduct);

router.post('/upload', upload.single('image'), uploadImage);

router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRoleValidation, validateRequest, updateUserRole);
router.delete('/users/:id', userIdValidation, validateRequest, deleteUser);

router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatusValidation, validateRequest, updateOrderStatus);

export default router;

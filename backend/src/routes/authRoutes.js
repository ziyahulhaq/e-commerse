import { Router } from 'express';
import {
  login,
  loginValidation,
  logout,
  register,
  registerValidation
} from '../controllers/authController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.post('/register', registerValidation, validateRequest, register);
router.post('/login', loginValidation, validateRequest, login);
router.post('/logout', logout);

export default router;

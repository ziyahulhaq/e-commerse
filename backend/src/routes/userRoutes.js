import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  updateProfileValidation
} from '../controllers/userController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.get('/profile', getProfile);
router.put('/profile', updateProfileValidation, validateRequest, updateProfile);

export default router;

import { Router } from 'express';
import { addReview, addReviewValidation } from '../controllers/reviewController.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();

router.post('/', addReviewValidation, validateRequest, addReview);

export default router;

import express from 'express';
import { getReviews, createReview } from '../controllers/reviews.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getReviews)
  .post(protect, createReview);

export default router;

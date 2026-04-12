import express from 'express';
import {
  getPricings,
  getPricing,
  createPricing,
  updatePricing,
  deletePricing
} from '../controllers/pricing.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router
  .route('/')
  .get(getPricings)
  .post(protect, authorize('admin'), createPricing);

router
  .route('/:id')
  .get(getPricing)
  .put(protect, authorize('admin'), updatePricing)
  .delete(protect, authorize('admin'), deletePricing);

export default router;

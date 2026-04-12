import express from 'express';
import { processPayment, getPayments } from '../controllers/payments.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/process', processPayment);
router.get('/', getPayments);

export default router;

import express from 'express';
import {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  deleteBooking
} from '../controllers/bookings.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/create', createBooking);
router.get('/user', getBookings);

router
  .route('/')
  .get(getBookings)
  .post(createBooking);

router
  .route('/:id')
  .get(getBooking)
  .put(updateBooking)
  .delete(deleteBooking);

export default router;

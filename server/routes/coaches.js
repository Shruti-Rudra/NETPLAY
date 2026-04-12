import express from 'express';
import { updateCoachProfile, getCoaches, bookCoach, getMyCoachBookings } from '../controllers/coaches.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getCoaches);

router.post('/profile', updateCoachProfile);
router.post('/:id/book', bookCoach);
router.get('/bookings', getMyCoachBookings);

export default router;

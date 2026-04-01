import express from 'express';
import { updatePlayerProfile, getPlayers, bookPlayer, getMyPlayerBookings } from '../controllers/players.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getPlayers);

router.post('/profile', updatePlayerProfile);
router.post('/:id/book', bookPlayer);
router.get('/bookings', getMyPlayerBookings);

export default router;

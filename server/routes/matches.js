import express from 'express';
import { createMatch, getMatches, joinMatch, getMyMatches } from '../controllers/matches.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createMatch)
  .get(getMatches);

router.get('/my', getMyMatches);
router.put('/:id/join', joinMatch);

export default router;

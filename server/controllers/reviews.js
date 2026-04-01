import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Review from '../models/Review.js';
import User from '../models/User.js';

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public
export const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find()
    .populate({ path: 'user', select: 'firstName middleName lastName' })
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: reviews.length, data: reviews });
});

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
export const createReview = asyncHandler(async (req, res, next) => {
  const { rating, title, text, courtName } = req.body;

  const review = await Review.create({
    user: req.user.id,
    rating,
    title,
    text,
    courtName: courtName || 'General'
  });

  const populated = await review.populate({
    path: 'user',
    select: 'firstName middleName lastName'
  });

  res.status(201).json({ success: true, data: populated });
});

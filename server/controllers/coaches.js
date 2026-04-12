import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import CoachProfile from '../models/CoachProfile.js';
import CoachBooking from '../models/CoachBooking.js';
import User from '../models/User.js';
import PlayerHireProfile from '../models/PlayerHireProfile.js';

// @desc      Create or update coach profile
// @route     POST /api/coaches/profile
// @access    Private
export const updateCoachProfile = asyncHandler(async (req, res, next) => {
  // Check if user has a player profile
  const playerProfile = await PlayerHireProfile.findOne({ user: req.user.id });
  if (playerProfile) {
    return next(new ErrorResponse('Once you become a Player, you cannot register as a Coach.', 400));
  }

  let profile = await CoachProfile.findOne({ user: req.user.id });

  if (profile) {
    profile = await CoachProfile.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
  } else {
    req.body.user = req.user.id;
    profile = await CoachProfile.create(req.body);
  }

  res.status(200).json({
    success: true,
    data: profile
  });
});

// @desc      Get all coaches
// @route     GET /api/coaches
// @access    Private
export const getCoaches = asyncHandler(async (req, res, next) => {
  const coaches = await CoachProfile.find().populate({
    path: 'user',
    select: 'firstName middleName lastName email phone gender'
  });

  res.status(200).json({
    success: true,
    count: coaches.length,
    data: coaches
  });
});

// @desc      Book a coach
// @route     POST /api/coaches/:id/book
// @access    Private
export const bookCoach = asyncHandler(async (req, res, next) => {
  const coachProfile = await CoachProfile.findById(req.params.id);

  if (!coachProfile) {
    return next(new ErrorResponse(`No coach found with id of ${req.params.id}`, 404));
  }

  // Security check: cannot book self
  if (coachProfile.user.toString() === req.user.id) {
    return next(new ErrorResponse('You cannot book yourself as a coach', 400));
  }

  const { date, time, duration } = req.body;

  // Let's assume duration is passed, e.g., 1 session = 1 hour
  const totalPrice = coachProfile.pricePerSession * (duration || 1);

  const booking = await CoachBooking.create({
    coach: coachProfile.user,
    bookedBy: req.user.id,
    date,
    time,
    totalPrice,
    status: 'pending'
  });

  res.status(201).json({
    success: true,
    data: booking
  });
});

// @desc      Get my coach bookings (as coach or as booker)
// @route     GET /api/coaches/bookings
// @access    Private
export const getMyCoachBookings = asyncHandler(async (req, res, next) => {
  const bookings = await CoachBooking.find({
    $or: [
      { coach: req.user.id },
      { bookedBy: req.user.id }
    ]
  }).populate('coach', 'firstName lastName email').populate('bookedBy', 'firstName lastName email');

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings
  });
});

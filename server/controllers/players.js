import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import PlayerHireProfile from '../models/PlayerHireProfile.js';
import PlayerBooking from '../models/PlayerBooking.js';
import User from '../models/User.js';
import CoachProfile from '../models/CoachProfile.js';

// @desc      Create or update player hire profile
// @route     POST /api/players/profile
// @access    Private
export const updatePlayerProfile = asyncHandler(async (req, res, next) => {
  // Check if user has a coach profile
  const coachProfile = await CoachProfile.findOne({ user: req.user.id });
  if (coachProfile) {
    return next(new ErrorResponse('Once you become a Coach, you cannot register as a Player.', 400));
  }

  let profile = await PlayerHireProfile.findOne({ user: req.user.id });

  if (profile) {
    profile = await PlayerHireProfile.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
  } else {
    req.body.user = req.user.id;
    profile = await PlayerHireProfile.create(req.body);
  }

  res.status(200).json({
    success: true,
    data: profile
  });
});

// @desc      Get all available players
// @route     GET /api/players
// @access    Private
export const getPlayers = asyncHandler(async (req, res, next) => {
  const players = await PlayerHireProfile.find({ isAvailable: true }).populate({
    path: 'user',
    select: 'firstName middleName lastName email phone gender'
  });

  res.status(200).json({
    success: true,
    count: players.length,
    data: players
  });
});

// @desc      Book a player
// @route     POST /api/players/:id/book
// @access    Private
export const bookPlayer = asyncHandler(async (req, res, next) => {
  const playerProfile = await PlayerHireProfile.findById(req.params.id);

  if (!playerProfile) {
    return next(new ErrorResponse(`No player found with id of ${req.params.id}`, 404));
  }

  // Security check: cannot book self
  if (playerProfile.user.toString() === req.user.id) {
    return next(new ErrorResponse('You cannot book yourself as a player', 400));
  }

  const { date, startTime, endTime } = req.body;

  // Calculate price (placeholder logic, assuming duration in hours)
  // Let's assume duration is passed or calculated from start/end
  // For simplicity, we'll take totalPrice from body or calculate
  const duration = 1; // Default to 1 hour for now
  const totalPrice = playerProfile.pricePerHour * duration;

  const booking = await PlayerBooking.create({
    player: playerProfile.user,
    bookedBy: req.user.id,
    date,
    startTime,
    endTime,
    totalPrice,
    status: 'pending'
  });

  res.status(201).json({
    success: true,
    data: booking
  });
});

// @desc      Get my player bookings (as player or as booker)
// @route     GET /api/players/bookings
// @access    Private
export const getMyPlayerBookings = asyncHandler(async (req, res, next) => {
  const bookings = await PlayerBooking.find({
    $or: [
      { player: req.user.id },
      { bookedBy: req.user.id }
    ]
  }).populate('player', 'firstName lastName email').populate('bookedBy', 'firstName lastName email');

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings
  });
});

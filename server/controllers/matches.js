import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import MatchRequest from '../models/MatchRequest.js';

// @desc      Create match request
// @route     POST /api/matches
// @access    Private
export const createMatch = asyncHandler(async (req, res, next) => {
  req.body.user = req.user.id;

  const match = await MatchRequest.create(req.body);

  res.status(201).json({
    success: true,
    data: match
  });
});

// @desc      Get all open match requests
// @route     GET /api/matches
// @access    Private
export const getMatches = asyncHandler(async (req, res, next) => {
  const matches = await MatchRequest.find({ status: 'open' }).populate({
    path: 'user',
    select: 'firstName lastName email'
  });

  res.status(200).json({
    success: true,
    count: matches.length,
    data: matches
  });
});

// @desc      Join a match
// @route     PUT /api/matches/:id/join
// @access    Private
export const joinMatch = asyncHandler(async (req, res, next) => {
  let match = await MatchRequest.findById(req.params.id);

  if (!match) {
    return next(new ErrorResponse(`No match found with id of ${req.params.id}`, 404));
  }

  if (match.status !== 'open') {
    return next(new ErrorResponse('Match is no longer open', 400));
  }

  // Prevent creator from joining their own match (optional, but good)
  if (match.user.toString() === req.user.id) {
    return next(new ErrorResponse('You cannot join your own match request', 400));
  }

  // Prevent duplicate joins
  if (match.joinedPlayers.includes(req.user.id)) {
    return next(new ErrorResponse('You have already joined this match', 400));
  }

  // Add user to joinedPlayers
  match.joinedPlayers.push(req.user.id);

  // Auto-confirm if full
  if (match.joinedPlayers.length >= match.requiredPlayers) {
    match.status = 'confirmed';
  }

  await match.save();

  res.status(200).json({
    success: true,
    data: match
  });
});

// @desc      Get my match requests (created or joined)
// @route     GET /api/matches/my
// @access    Private
export const getMyMatches = asyncHandler(async (req, res, next) => {
  const matches = await MatchRequest.find({
    $or: [
      { user: req.user.id },
      { joinedPlayers: req.user.id }
    ]
  }).populate('user', 'firstName lastName email');

  res.status(200).json({
    success: true,
    count: matches.length,
    data: matches
  });
});

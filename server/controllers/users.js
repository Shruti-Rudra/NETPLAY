import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import User from '../models/User.js';

// @desc      Get all users
// @route     GET /api/users
// @access    Private/Admin
export const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find();

  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// @desc      Get current user profile
// @route     GET /api/users/profile
// @access    Private
export const getProfile = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    data: user
  });
});

// @desc      Update current user profile
// @route     PUT /api/users/profile
// @access    Private
export const updateProfile = asyncHandler(async (req, res, next) => {
  // Frontend sends { name, phone } where `name` is a full name string.
  // Backend schema stores first/middle/last; we map the provided name back to those fields.
  const currentUser = await User.findById(req.user.id);
  if (!currentUser) {
    return next(new ErrorResponse(`No user found with the id of ${req.user.id}`, 404));
  }

  const fullName = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const nameParts = fullName ? fullName.split(/\s+/).filter(Boolean) : [];

  const firstName = nameParts[0] || currentUser.firstName;
  const lastName =
    nameParts.length >= 2 ? nameParts[nameParts.length - 1] : currentUser.lastName;
  const middleName =
    nameParts.length >= 3 ? nameParts.slice(1, -1).join(' ') : (nameParts.length === 2 ? '' : currentUser.middleName);

  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      firstName,
      middleName,
      lastName,
      phone: req.body.phone ?? currentUser.phone
    },
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    data: user
  });
});

// @desc      Get single user
// @route     GET /api/users/:id
// @access    Private/Admin
export const getUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorResponse(`No user found with the id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// @desc      Create user
// @route     POST /api/users
// @access    Private/Admin
export const createUser = asyncHandler(async (req, res, next) => {
  const user = await User.create(req.body);

  res.status(201).json({
    success: true,
    data: user
  });
});

// @desc      Update user
// @route     PUT /api/users/:id
// @access    Private/Admin
export const updateUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!user) {
    return next(new ErrorResponse(`No user found with the id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// @desc      Delete user
// @route     DELETE /api/users/:id
// @access    Private/Admin
export const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return next(new ErrorResponse(`No user found with the id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc      Update user membership plan
// @route     PUT /api/users/membership
// @access    Private
export const updateMembership = asyncHandler(async (req, res, next) => {
  const { plan } = req.body;

  const validPlans = ['none', 'basic', 'premium', 'pro'];
  if (!validPlans.includes(plan)) {
    return next(new ErrorResponse('Invalid membership plan', 400));
  }

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { membership: plan },
    { new: true, runValidators: true }
  );

  res.status(200).json({ success: true, data: user });
});

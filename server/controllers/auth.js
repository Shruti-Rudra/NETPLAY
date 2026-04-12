import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import User from '../models/User.js';

// @desc      Register user
// @route     POST /api/auth/register
// @access    Public
export const register = asyncHandler(async (req, res, next) => {
  const { 
    firstName, middleName, lastName, 
    email, password, phone, 
    address, gender, languages, hobbies,
    role
  } = req.body;

  try {
    // Create user
    const user = await User.create({
      firstName,
      middleName,
      lastName,
      email,
      password,
      phone,
      address,
      gender,
      languages,
      hobbies,
      role
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    if (error.code === 11000) {
      if (error.keyPattern.email) {
        return next(new ErrorResponse('An account with this email already exists', 400));
      }
      if (error.keyPattern.phone) {
        return next(new ErrorResponse('An account with this phone number already exists', 400));
      }
    }
    next(error);
  }
});

// @desc      Login user
// @route     POST /api/auth/login
// @access    Public
export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Validate email & password
  if (!email || !password) {
    return next(new ErrorResponse('Please provide an email and password', 400));
  }

  // Check for user
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  // Check if password matches
  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    return next(new ErrorResponse('Invalid credentials', 401));
  }

  sendTokenResponse(user, 200, res);
});

// @desc      Get current logged in user
// @route     GET /api/auth/me
// @access    Private
export const getMe = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    data: user
  });
});

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = user.getSignedJwtToken();

  res
    .status(statusCode)
    .json({
      success: true,
      token,
      user
    });
};

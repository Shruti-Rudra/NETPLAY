import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Pricing from '../models/Pricing.js';

// @desc      Get all pricing plans
// @route     GET /api/pricing
// @access    Public
export const getPricings = asyncHandler(async (req, res, next) => {
  const pricings = await Pricing.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: pricings.length,
    data: pricings
  });
});

// @desc      Get single pricing plan
// @route     GET /api/pricing/:id
// @access    Public
export const getPricing = asyncHandler(async (req, res, next) => {
  const pricing = await Pricing.findById(req.params.id);

  if (!pricing) {
    return next(new ErrorResponse(`Pricing plan not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: pricing
  });
});

// @desc      Create new pricing plan
// @route     POST /api/pricing
// @access    Private/Admin
export const createPricing = asyncHandler(async (req, res, next) => {
  const pricing = await Pricing.create(req.body);

  res.status(201).json({
    success: true,
    data: pricing
  });
});

// @desc      Update pricing plan
// @route     PUT /api/pricing/:id
// @access    Private/Admin
export const updatePricing = asyncHandler(async (req, res, next) => {
  let pricing = await Pricing.findById(req.params.id);

  if (!pricing) {
    return next(new ErrorResponse(`Pricing plan not found with id of ${req.params.id}`, 404));
  }

  pricing = await Pricing.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: pricing
  });
});

// @desc      Delete pricing plan
// @route     DELETE /api/pricing/:id
// @access    Private/Admin
export const deletePricing = asyncHandler(async (req, res, next) => {
  const pricing = await Pricing.findById(req.params.id);

  if (!pricing) {
    return next(new ErrorResponse(`Pricing plan not found with id of ${req.params.id}`, 404));
  }

  await pricing.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import PlayerBooking from '../models/PlayerBooking.js';
import CoachBooking from '../models/CoachBooking.js';

// @desc      Process mock payment
// @route     POST /api/payments/process
// @access    Private
export const processPayment = asyncHandler(async (req, res, next) => {
  const { bookingId, bookingModel = 'Booking', paymentMethod } = req.body;

  // 1. Find the booking in the correct model
  let Model;
  if (bookingModel === 'PlayerBooking') Model = PlayerBooking;
  else if (bookingModel === 'CoachBooking') Model = CoachBooking;
  else Model = Booking;

  const booking = await Model.findById(bookingId);

  if (!booking) {
    return next(new ErrorResponse(`No booking with the id of ${bookingId} found in ${bookingModel}`, 404));
  }

  // Make sure user is booking owner (bookedBy for new models, user for old)
  if (bookingModel === 'Booking') {
    if (booking.user.toString() !== req.user.id) {
      return next(new ErrorResponse(`Not authorized to pay for this booking`, 401));
    }
  } else {
    if (booking.bookedBy.toString() !== req.user.id) {
      return next(new ErrorResponse(`Not authorized to pay for this booking`, 401));
    }
  }

  if (booking.paymentStatus === 'paid') {
    return next(new ErrorResponse(`Booking is already paid`, 400));
  }

  // 2. Mock Payment Gateway logic (simulating success 95% of the time)
  const isSuccess = Math.random() > 0.05;
  
  if (!isSuccess) {
    return next(new ErrorResponse('Payment failed due to bank network issues. Please try again.', 400));
  }

  // Mock transaction ID
  const transactionId = `txn_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;

  // 3. Create payment record
  const payment = await Payment.create({
    user: req.user.id,
    booking: booking._id,
    bookingModel: bookingModel,
    amount: booking.totalPrice,
    currency: 'INR',
    status: 'successful',
    transactionId,
    paymentMethod
  });

  // 4. Update booking status
  booking.paymentStatus = 'paid';
  booking.status = 'confirmed';
  await booking.save();

  res.status(200).json({
    success: true,
    message: 'Payment processed successfully',
    data: payment
  });
});

// @desc      Get user payments
// @route     GET /api/payments
// @access    Private
export const getPayments = asyncHandler(async (req, res, next) => {
  let query;

  if (req.user.role !== 'admin') {
    query = Payment.find({ user: req.user.id }).populate('booking');
  } else {
    query = Payment.find().populate('booking').populate({
      path: 'user',
      select: 'firstName middleName lastName email'
    });
  }

  const payments = await query;

  res.status(200).json({
    success: true,
    count: payments.length,
    data: payments
  });
});

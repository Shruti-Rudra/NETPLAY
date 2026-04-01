import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Booking from '../models/Booking.js';

const timeToMinutes = (t) => {
  if (typeof t !== 'string') return NaN;
  const m = t.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return NaN;
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  if (!Number.isInteger(hh) || !Number.isInteger(mm)) return NaN;
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return NaN;
  return hh * 60 + mm;
};

// @desc      Get all bookings
// @route     GET /api/bookings
// @access    Private
export const getBookings = asyncHandler(async (req, res, next) => {
  let query;

  // If not admin, only get user's own bookings
  if (req.user.role !== 'admin') {
    query = Booking.find({ user: req.user.id });
  } else {
    query = Booking.find().populate({
      path: 'user',
      select: 'firstName middleName lastName email phone'
    });
  }

  const bookings = await query;

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings
  });
});

// @desc      Get single booking
// @route     GET /api/bookings/:id
// @access    Private
export const getBooking = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id).populate({
    path: 'user',
    select: 'firstName middleName lastName email phone'
  });

  if (!booking) {
    return next(new ErrorResponse(`No booking with the id of ${req.params.id}`, 404));
  }

  // Make sure user is booking owner or admin
  if (booking.user.id.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse(`User ${req.user.id} is not authorized to view this booking`, 401));
  }

  res.status(200).json({
    success: true,
    data: booking
  });
});

// @desc      Create booking
// @route     POST /api/bookings
// @access    Private
export const createBooking = asyncHandler(async (req, res, next) => {
  // Add user to req.body
  req.body.user = req.user.id;

  const { courtNumber, date, startTime, endTime, duration, totalPrice } = req.body;

  // Basic sanity validation (frontend is UI-driven, but backend must enforce)
  const startMins = timeToMinutes(startTime);
  const endMins = timeToMinutes(endTime);
  if (!Number.isFinite(startMins) || !Number.isFinite(endMins)) {
    return next(new ErrorResponse('Invalid time format. Use HH:MM (24-hour).', 400));
  }
  if (endMins <= startMins) {
    return next(new ErrorResponse('End time must be after start time.', 400));
  }
  const computedDuration = (endMins - startMins) / 60;
  if (typeof duration !== 'number' || duration <= 0 || Math.abs(duration - computedDuration) > 1e-9) {
    return next(new ErrorResponse('Duration does not match start/end time.', 400));
  }
  if (typeof totalPrice !== 'number' || totalPrice <= 0) {
    return next(new ErrorResponse('Total price must be a positive number.', 400));
  }

  // Prevent overlapping bookings on the same court + date.
  // We treat `pending` and `confirmed` bookings as occupying the slot.
  const bookingDay = new Date(date);
  if (Number.isNaN(bookingDay.getTime())) {
    return next(new ErrorResponse('Invalid booking date.', 400));
  }
  const dayStart = new Date(bookingDay);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(bookingDay);
  dayEnd.setHours(23, 59, 59, 999);

  const existing = await Booking.find({
    courtNumber,
    date: { $gte: dayStart, $lte: dayEnd },
    status: { $in: ['pending', 'confirmed'] }
  }).select('startTime endTime');

  const overlaps = existing.some((b) => {
    const bStart = timeToMinutes(b.startTime);
    const bEnd = timeToMinutes(b.endTime);
    // overlap rule: [start,end) intersects [bStart,bEnd)
    return Number.isFinite(bStart) && Number.isFinite(bEnd) && startMins < bEnd && endMins > bStart;
  });
  if (overlaps) {
    return next(new ErrorResponse('Selected slot is already booked for this court.', 400));
  }

  const booking = await Booking.create(req.body);

  res.status(201).json({
    success: true,
    data: booking
  });
});

// @desc      Update booking
// @route     PUT /api/bookings/:id
// @access    Private
export const updateBooking = asyncHandler(async (req, res, next) => {
  let booking = await Booking.findById(req.params.id);

  if (!booking) {
    return next(new ErrorResponse(`No booking with the id of ${req.params.id}`, 404));
  }

  // Make sure user is booking owner or admin
  if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse(`User ${req.user.id} is not authorized to update this booking`, 401));
  }

  booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: booking
  });
});

// @desc      Delete booking
// @route     DELETE /api/bookings/:id
// @access    Private
export const deleteBooking = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return next(new ErrorResponse(`No booking with the id of ${req.params.id}`, 404));
  }

  // Make sure user is booking owner or admin
  if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse(`User ${req.user.id} is not authorized to delete this booking`, 401));
  }

  await booking.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

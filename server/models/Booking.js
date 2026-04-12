import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  courtNumber: {
    type: Number,
    required: [true, 'Please specify court number'],
    min: 1,
    max: 12
  },
  date: {
    type: Date,
    required: [true, 'Please specify booking date']
  },
  startTime: {
    type: String,
    required: [true, 'Please specify start time']
  },
  endTime: {
    type: String,
    required: [true, 'Please specify end time']
  },
  duration: {
    type: Number,
    required: [true, 'Please specify booking duration in hours']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded'],
    default: 'unpaid'
  },
  totalPrice: {
    type: Number,
    required: [true, 'Please specify total price']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;

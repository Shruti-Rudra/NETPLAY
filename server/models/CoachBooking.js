import mongoose from 'mongoose';

const coachBookingSchema = new mongoose.Schema({
  coach: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  bookedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Please specify booking date']
  },
  time: {
    type: String,
    required: [true, 'Please specify booking time']
  },
  totalPrice: {
    type: Number,
    required: [true, 'Please specify total price']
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
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const CoachBooking = mongoose.model('CoachBooking', coachBookingSchema);

export default CoachBooking;

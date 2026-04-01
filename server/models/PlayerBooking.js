import mongoose from 'mongoose';

const playerBookingSchema = new mongoose.Schema({
  player: {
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
  startTime: {
    type: String,
    required: [true, 'Please specify start time']
  },
  endTime: {
    type: String,
    required: [true, 'Please specify end time']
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

const PlayerBooking = mongoose.model('PlayerBooking', playerBookingSchema);

export default PlayerBooking;

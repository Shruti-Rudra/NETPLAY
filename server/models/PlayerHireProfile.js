import mongoose from 'mongoose';

const availabilitySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Please specify availability date']
  },
  startTime: {
    type: String,
    required: [true, 'Please specify start time']
  },
  endTime: {
    type: String,
    required: [true, 'Please specify end time']
  }
});

const playerHireProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  pricePerHour: {
    type: Number,
    required: [true, 'Please specify price per hour']
  },
  skillLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: [true, 'Please specify skill level']
  },
  availability: [availabilitySchema],
  rating: {
    type: Number,
    default: 0
  },
  totalMatchesPlayed: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const PlayerHireProfile = mongoose.model('PlayerHireProfile', playerHireProfileSchema);

export default PlayerHireProfile;

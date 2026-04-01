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

const coachProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  sportType: {
    type: String,
    required: [true, 'Please specify sport type']
  },
  experience: {
    type: Number,
    required: [true, 'Please specify experience in years']
  },
  pricePerSession: {
    type: Number,
    required: [true, 'Please specify price per session']
  },
  availability: [availabilitySchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const CoachProfile = mongoose.model('CoachProfile', coachProfileSchema);

export default CoachProfile;

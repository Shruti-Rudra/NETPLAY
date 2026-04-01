import mongoose from 'mongoose';

const matchRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Please specify match date']
  },
  time: {
    type: String,
    required: [true, 'Please specify match time']
  },
  courtNumber: {
    type: String
  },
  skillLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: [true, 'Please specify skill level']
  },
  requiredPlayers: {
    type: Number,
    required: [true, 'Please specify required players count'],
    min: 1
  },
  joinedPlayers: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    }
  ],
  status: {
    type: String,
    enum: ['open', 'confirmed', 'completed'],
    default: 'open'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const MatchRequest = mongoose.model('MatchRequest', matchRequestSchema);

export default MatchRequest;

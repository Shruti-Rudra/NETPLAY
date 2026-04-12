import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
  {
  firstName: {
    type: String,
    required: [true, 'Please add a first name'],
    trim: true,
    maxlength: 20
  },
  middleName: {
    type: String,
    trim: true,
    maxlength: 20
  },
  lastName: {
    type: String,
    required: [true, 'Please add a last name'],
    trim: true,
    maxlength: 20
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    unique: true,
    match: [
      /^[0-9]{10}$/,
      'Phone number must be exactly 10 digits'
    ]
  },
  address: {
    country: String,
    state: String,
    city: String
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other']
  },
  languages: {
    type: [String],
    default: []
  },
  hobbies: {
    type: [String],
    validate: {
      validator: function(v) {
        return v && v.length >= 3;
      },
      message: 'You must select at least 3 hobbies'
    }
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'player', 'coach'],
    default: 'user'
  },
  membership: {
    type: String,
    enum: ['none', 'basic', 'premium', 'pro'],
    default: 'none'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
  },
  {
    // Ensure virtual fields (like `name`) show up in API responses
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Display name used by the frontend (derived from first/middle/last name)
userSchema.virtual('name').get(function () {
  const parts = [this.firstName, this.middleName, this.lastName]
    .filter(Boolean)
    .map((p) => String(p).trim())
    .filter(Boolean);
  return parts.join(' ');
});

// Encrypt password using bcrypt
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Sign JWT and return
userSchema.methods.getSignedJwtToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;

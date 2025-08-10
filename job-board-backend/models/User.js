const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['employer', 'candidate'],
    default: 'candidate'
  },
  bio: {
    type: String
  },
  linkedinUrl: {
    type: String
  },
  skills: [{
    type: String
  }],
  walletAddress: {
    type: String
  },
  ensName: {
    type: String
  },
  isVerified: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('User', userSchema);

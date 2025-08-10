const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String, // e.g. "California, USA"
  country: String,  // e.g. "USA"
  state: String,    // e.g. "California"
  workType: String, // e.g. "Remote", "Hybrid", "Onsite"
  description: String,
  skills: [{ type: String }],
  budget: { type: Number },
  tags: [{ type: String }],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  postedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Job', jobSchema);

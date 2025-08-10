// Seed jobs script for local development
const mongoose = require('mongoose');
const Job = require('./models/Job');

mongoose.connect('mongodb://localhost:27017/job-board', { useNewUrlParser: true, useUnifiedTopology: true });

const jobs = require('./sampleJobs');

async function seedJobs() {
  await Job.deleteMany({});
  await Job.insertMany(jobs);
  console.log('Demo jobs seeded!');
  mongoose.disconnect();
}

seedJobs();

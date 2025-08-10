
const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// DEBUG: Get all jobs (no filters)
router.get('/jobs/debug-all', async (req, res) => {
  try {
    const jobs = await Job.find({});
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch all jobs' });
  }
});

// POST /api/post-job

// POST /api/post-job
router.post('/post-job', async (req, res) => {
  try {
    const { title, company, location, country, state, workType, description, skills, budget, tags, postedBy } = req.body;
    const job = new Job({
      title,
      company,
      location,
      country,
      state,
      workType,
      description,
      skills,
      budget,
      tags,
      postedBy
    });
    await job.save();
    res.status(201).json({ message: 'Job posted successfully' });
  } catch (error) {
    console.error('❌ Error posting job:', error);
    res.status(500).json({ message: 'Failed to post job' });
  }
});

// GET /api/jobs - list all jobs
router.get('/jobs', async (req, res) => {
  try {
    const jobs = await Job.find().populate('postedBy', 'name email');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
});

// GET /api/jobs/filter?skills=js,react&country=USA&state=California&workType=Remote&tags=remote
router.get('/jobs/filter', async (req, res) => {
  try {
    const { skills, country, state, workType, tags } = req.query;
    let query = {};
    if (skills) {
      query.skills = { $in: skills.split(',') };
    }
    if (country) {
      query.country = country;
    }
    if (state) {
      query.state = state;
    }
    if (workType) {
      query.workType = workType;
    }
    if (tags) {
      query.tags = { $in: tags.split(',') };
    }
    const jobs = await Job.find(query).populate('postedBy', 'name email');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to filter jobs' });
  }
});

module.exports = router;

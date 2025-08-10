// job-board-backend/routes/recommend.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Job = require('../models/Job');


// POST /api/recommend-jobs
// Body: { userId }
router.post('/recommend-jobs', async (req, res) => {
  try {
    const { userId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const jobs = await Job.find();

    // Simple skill-matching recommendation
    const userSkills = user.skills.map(s => s.toLowerCase());
    // Score jobs by number of matching skills
    const scoredJobs = jobs.map(job => {
      const jobSkills = (job.skills || []).map(s => s.toLowerCase());
      const matchCount = jobSkills.filter(skill => userSkills.includes(skill)).length;
      return { job, matchCount };
    });
    // Sort by match count descending
    scoredJobs.sort((a, b) => b.matchCount - a.matchCount);
    // Take top 5
    const recommendedJobs = scoredJobs.slice(0, 5).map(j => j.job);
    res.json(recommendedJobs);
  } catch (err) {
    console.error('AI job recommendation error:', err);
    res.status(500).json({ error: 'Failed to recommend jobs' });
  }
});

module.exports = router;

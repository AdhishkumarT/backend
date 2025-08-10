const postsRoutes = require('./routes/posts');
const recommendRouter = require('./routes/recommend');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const applicationRoutes = require('./routes/applications');
const jobRoutes = require('./routes/jobs');
const authRoutes = require('./routes/auth');
const skillsRoutes = require('./routes/skills');




const path = require('path');
const app = express();

mongoose.connect('mongodb://localhost:27017/job-board', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Connected to MongoDB Compass'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.use(cors());
app.use(express.json());


// Serve uploaded post images statically
app.use('/uploads/posts', express.static(path.join(__dirname, 'uploads/posts')));

app.use('/api', authRoutes);
app.use('/api', postsRoutes);
app.use('/api', applicationRoutes);
app.use('/api', jobRoutes);
app.use('/api', skillsRoutes);
app.use('/api', recommendRouter);

app.get('/', (req, res) => {
  res.send('🚀 Job Board Backend is running!');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

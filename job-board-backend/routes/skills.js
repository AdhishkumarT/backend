const express = require('express');
const router = express.Router();
const axios = require('axios');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');

// Multer setup for file uploads
const upload = multer({ dest: 'uploads/' });
let GEMINI_MODEL = null;
let GEMINI_API_URL = null;

const OPENAI_API_KEY = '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';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const GEMINI_API_KEY = 'AIzaSyDDnXb3DBqHnAtRN7wesUP77-k7IcOITYs';

// POST /api/extract-skills-from-bio
router.post('/extract-skills-from-bio', async (req, res) => {
  const { bio } = req.body;
  if (!bio) return res.status(400).json({ message: 'Bio is required' });
  try {
    const candidate_labels = [
      'Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Data Analysis', 'Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Project Management', 'SQL', 'Java', 'C++', 'Cloud Computing', 'AI', 'Blockchain', 'Web Development', 'Design', 'Testing', 'DevOps'
    ];
    const prompt = `Extract the following skills from this bio: ${candidate_labels.join(", ")}.\nBio: ${bio}\nReturn only the skills found as a JSON array.`;
    const openaiReq = {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert at extracting skills from text.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 256,
      temperature: 0.2
    };
    const response = await axios.post(
      OPENAI_API_URL,
      openaiReq,
      { headers: { 'Authorization': `Bearer ${OPENAI_API_KEY}`, 'Content-Type': 'application/json' } }
    );
    let skills = [];
    if (response.data && response.data.choices && response.data.choices[0].message && response.data.choices[0].message.content) {
      const text = response.data.choices[0].message.content;
      try {
        skills = JSON.parse(text);
      } catch (e) {
        skills = candidate_labels.filter(label => text.includes(label));
      }
    }
    res.json({ skills });
  } catch (error) {
    console.error('OpenAI API error:', error.response?.data || error.message);
    res.status(500).json({ message: 'AI skill extraction from bio failed', error: error.message });
  }
});

// POST /api/extract-skills-from-resume
router.post('/extract-skills-from-resume', upload.single('resume'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Resume file is required' });
  try {
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    const resumeText = pdfData.text;
    const candidate_labels = [
      'Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'Data Analysis', 'Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Project Management', 'SQL', 'Java', 'C++', 'Cloud Computing', 'AI', 'Blockchain', 'Web Development', 'Design', 'Testing', 'DevOps'
    ];
    const prompt = `Extract the following skills from this resume: ${candidate_labels.join(", ")}.\nResume: ${resumeText}\nReturn only the skills found as a JSON array.`;
    const openaiReq = {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert at extracting skills from text.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 256,
      temperature: 0.2
    };
    const response = await axios.post(
      OPENAI_API_URL,
      openaiReq,
      { headers: { 'Authorization': `Bearer ${OPENAI_API_KEY}`, 'Content-Type': 'application/json' } }
    );
    let skills = [];
    if (response.data && response.data.choices && response.data.choices[0].message && response.data.choices[0].message.content) {
      const text = response.data.choices[0].message.content;
      try {
        skills = JSON.parse(text);
      } catch (e) {
        skills = candidate_labels.filter(label => text.includes(label));
      }
    }
    res.json({ skills });
    fs.unlinkSync(req.file.path); // Clean up uploaded file
  } catch (error) {
    console.error('OpenAI API error:', error.response?.data || error.message);
    res.status(500).json({ message: 'AI skill extraction from resume failed', error: error.message });
  }
});

module.exports = router;

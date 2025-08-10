const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const nodemailer = require('nodemailer');

// ✅ Email transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'jobboard.notify@gmail.com',          // ← your Gmail address
    pass: 'cvkjwtwokjuwtvod' // ← paste the App Password here (no spaces)
  }
});


router.post('/apply', async (req, res) => {
  try {
    // 1. Save to MongoDB
    const application = new Application(req.body);
    await application.save();

    // 2. Email content setup
const mailOptions = {
  from: 'jobboard.notify@gmail.com',
  to: req.body.employerEmail,           // ✅ make sure this is coming from frontend
  replyTo: req.body.email,              // ✅ candidate's email as reply-to
  subject: `📩 New Application for ${req.body.jobTitle}`,
  text: `New job application from ${req.body.name} for ${req.body.jobTitle}`, // plain fallback
  html: `
    <h2>📄 New Job Application</h2>
    <p><strong>🧑 Name:</strong> ${req.body.name}</p>
    <p><strong>📧 Email:</strong> ${req.body.email}</p>
    <p><strong>📄 Resume:</strong> ${req.body.resumeText}</p>
    <p><strong>💼 Job Title:</strong> ${req.body.jobTitle}</p>
    <p><strong>🏢 Company:</strong> ${req.body.company}</p>
    <p><strong>🌍 Location:</strong> ${req.body.location}</p>
  `
};


    // 3. Send email
   
   transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('❌ Email send error:', error);
  } else {
    console.log('✅ Email sent:', info.response);
    console.log('📨 Full response:', JSON.stringify(info, null, 2)); // ✅ FULL DEBUG INFO
  }
});


    // 4. Respond to frontend
    res.status(201).json({ message: 'Application submitted and email sent ✅' });

  } catch (error) {
    console.error('❌ Error saving application:', error);
    res.status(500).json({ message: 'Server error while submitting application' });
  }
});

module.exports = router;

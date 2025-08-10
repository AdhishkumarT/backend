const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = 'my$uper$ecret@jobboard123!'; // ⚠️ replace with .env key in production

// ✅ POST /api/register
// ✅ DELETE /api/delete-user (for test cleanup)
router.delete('/delete-user', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });
    const result = await User.deleteOne({ email });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('❌ Error in /delete-user:', error);
    res.status(500).json({ message: 'Server error during user deletion' });
  }
});
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, walletAddress, ensName, isVerified, bio, linkedinUrl, skills } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create new user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      walletAddress,
      ensName,
      isVerified,
      bio,
      linkedinUrl,
      skills: skills ? skills.split(',').map(s => s.trim()) : []
    });

    await user.save();

    // 4. Generate JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // 5. Send token to frontend
    res.status(201).json({
      message: 'User registered successfully',
      token,
      role: user.role,
      name: user.name,
      isVerified: user.isVerified,
      ensName: user.ensName
    });

  } catch (error) {
    console.error('❌ Error in /register:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

module.exports = router;

// ✅ POST /api/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 2. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 3. Generate JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // 4. Send token and user info
    res.status(200).json({
      message: 'Login successful ✅',
      token,
      role: user.role,
      name: user.name
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});



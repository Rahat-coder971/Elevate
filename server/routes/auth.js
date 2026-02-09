const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Signup Student
router.post('/signup-student', async (req, res) => {
  try {
    const { email, password, name, interests } = req.body;
    
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'Email already exists' });

    user = new User({
      email, 
      password, 
      role: 'student',
      profile: { name, interests: interests || [] }
    });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
    
    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        profile: user.profile
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Signup Mentor
router.post('/signup-mentor', async (req, res) => {
  try {
    const { email, password, name, expertiseTags, bio, linkedin } = req.body;
    
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'Email already exists' });

    user = new User({
      email, 
      password, 
      role: 'mentor',
      profile: { 
        name, 
        expertiseTags: expertiseTags || [],
        bio: bio || '',
        linkedin: linkedin || ''
      }
    });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
    
    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        profile: user.profile
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

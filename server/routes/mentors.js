const express = require('express');
const router = express.Router();
const Mentor = require('../models/Mentor');
const Booking = require('../models/Booking');

// GET all mentors
router.get('/', async (req, res) => {
  try {
    const mentors = await Mentor.find({}).populate('bookings');
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create mentor
router.post('/', async (req, res) => {
  try {
    const mentor = new Mentor(req.body);
    await mentor.save();
    res.status(201).json(mentor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST book slot
router.post('/:mentorId/book', async (req, res) => {
  try {
    const { start, end, menteeEmail, notes } = req.body;
    const booking = new Booking({ 
      mentor: req.params.mentorId, 
      menteeEmail, 
      slot: { start: new Date(start), end: new Date(end) }, 
      notes 
    });
    await booking.save();
    await Mentor.findByIdAndUpdate(req.params.mentorId, { $push: { bookings: booking._id } });
    res.json({ message: 'Booking created', booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

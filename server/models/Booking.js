const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'Mentor', required: true },
  menteeEmail: { type: String, required: true },
  slot: {
    start: { type: Date, required: true },
    end: { type: Date, required: true }
  },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);

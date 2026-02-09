const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Basic route
app.get('/api/ping', (req, res) => res.json({ message: 'Elevate Hub API Live!' }));

// Auth routes (we'll add next)
app.use('/api/auth', require('./routes/auth'));
// Add after auth routes
app.use('/api/users', require('./routes/users'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/mentors', require('./routes/mentors'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running: http://localhost:${PORT}`);
  console.log(`📱 Test: http://localhost:${PORT}/api/ping`);
});

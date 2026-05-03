const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const questRoutes = require('./routes/quests');
const playerRoutes = require('./routes/players');
const categoryRoutes = require('./routes/categories');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve the test.html tester page
const path = require('path');
app.get('/test.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'test.html'));
});

// Root endpoint - confirms your server is running
app.get('/', (req, res) => {
  res.json({
    message: 'Quest Tracker API - Template',
    status: 'Your server is running! Follow the activity to build your API.',
    version: '1.0.0'
  });
});

// ==========================================================
// STEP 1: Add rate limiting, route mounting, docs, and
//         error handling by following the activity guide.
// ==========================================================

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
});
app.use(limiter);

// ==========================================================
// STEP 3: Add API key authentication middleware here,
//         before your route mounting lines.
// ==========================================================
const authenticateKey = (req, res, next) => {
  const apiKey = req.header('x-api-key');
  if (!apiKey || apiKey !== 'camp2024') {
    return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
  }
  next();
};

app.use(authenticateKey);

app.use('/api/quests', questRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/categories', categoryRoutes);

app.get('/api/docs', (req, res) => {
  res.json({
    documentation: 'Welcome to the Quest Tracker API!',
    endpoints: {
      quests: '/api/quests',
      players: '/api/players',
      categories: '/api/categories'
    }
  });
});

app.use((req, res, next) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Quest Tracker API server running on port ${PORT}`);
});

module.exports = app;

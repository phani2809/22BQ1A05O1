const express = require('express');
const cors = require('cors');
const loggingMiddleware = require('./loggingMiddleware');
const app = express();

app.use(cors());
app.use(express.json());
app.use(loggingMiddleware);

// Example endpoint for frontend interaction
app.post('/api/shorten', async (req, res) => {
  const { url, expiry, shortcode } = req.body;
  await req.logEvent('backend', 'info', 'handler', 'Shorten API called');
  // Simulate creation (in real use, call the backend URL shortener API here)
  res.json({ shortened: `https://short.url/${shortcode || 'abc123'}`, expiry });
});

// Endpoint: fetch statistics (dummy)
app.get('/api/statistics', async (req, res) => {
  await req.logEvent('backend', 'info', 'handler', 'Statistics API called');
  // Simulate statistics (replace with API integration)
  res.json([{
    shortcode: 'abc123',
    url: 'https://example.com',
    createdAt: new Date().toISOString(),
    expiry: new Date(Date.now() + 600000).toISOString(),
    clicks: 5,
    clickDetails: [
      { time: new Date().toISOString(), referrer: 'https://google.com', location: 'India' }
    ]
  }]);
});

app.listen(5000, () => console.log('Backend running on 5000'));

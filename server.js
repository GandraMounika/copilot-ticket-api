// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const ticketRoutes = require('./routes/tickets');
const apiKeyAuth = require('./middleware/auth');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }

  // Protected route: require API key for write actions
  app.use('/tickets', apiKeyAuth, ticketRoutes);

  // Optional: a health endpoint (no auth)
  app.get('/health', (req, res) => res.send({ status: 'ok' }));

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})();

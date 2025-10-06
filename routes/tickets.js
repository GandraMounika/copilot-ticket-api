// routes/tickets.js
const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');

// Create ticket
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const ticket = new Ticket(payload);
    await ticket.save();
    return res.status(201).json({ success: true, ticket });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Get all tickets
router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json({ success: true, tickets });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get single ticket by id or ticketNumber
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const ticket = await Ticket.findOne({ $or: [{ _id: id }, { ticketNumber: id }] });
    if (!ticket) return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, ticket });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update ticket (status/description)
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    const ticket = await Ticket.findOneAndUpdate(
      { $or: [{ _id: id }, { ticketNumber: id }] },
      updates,
      { new: true }
    );
    if (!ticket) return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, ticket });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;

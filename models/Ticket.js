// models/Ticket.js
const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  ticketNumber: { type: String, unique: true, required: true },
  user_name: { type: String, required: true },
  user_email: { type: String, required: true },
  manager_name: String,
  location: String,
  issue_description: { type: String, required: true },
  status: { type: String, enum: ['Open','In Progress','Resolved','Closed'], default: 'Open' },
  source: String,         // e.g., "copilot"
  metadata: Object
}, { timestamps: true });

// Simple ticketNumber generator if not present
ticketSchema.pre('validate', function(next) {
  if (!this.ticketNumber) {
    // T + last 8 digits of timestamp (unique enough for demo)
    this.ticketNumber = 'T' + (Date.now().toString().slice(-8));
  }
  next();
});

module.exports = mongoose.model('Ticket', ticketSchema);

const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema({
  locationName: { type: String, required: true },
  queueId: { type: String, required: true, unique: true },
  currentNumber: { type: Number, default: 0 },
  totalServed: { type: Number, default: 0 },
  avgTimePerPerson: { type: Number, default: 5 }, // minutes
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Queue', queueSchema);
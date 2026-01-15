const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
  queueId: { type: String, required: true },
  tokenNumber: { type: Number, required: true },
  deviceId: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['waiting', 'notified', 'served', 'skipped'], 
    default: 'waiting' 
  },
  joinedAt: { type: Date, default: Date.now },
  notifiedAt: { type: Date },
  servedAt: { type: Date }
});

tokenSchema.index({ queueId: 1, tokenNumber: 1 });

module.exports = mongoose.model('Token', tokenSchema);
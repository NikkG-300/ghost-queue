const Queue = require('../models/Queue');
const Token = require('../models/Token');
const QRCode = require('qrcode');

// Create New Queue (Admin)
exports.createQueue = async (req, res) => {
  try {
    const { locationName } = req.body;
    const queueId = `Q${Date.now()}`;
    
    const queue = await Queue.create({
      locationName,
      queueId
    });

    const qrCodeUrl = `${process.env.FRONTEND_URL}/join/${queueId}`;
    const qrCode = await QRCode.toDataURL(qrCodeUrl);

    res.status(201).json({ 
      success: true, 
      queue, 
      qrCode,
      joinUrl: qrCodeUrl 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Join Queue (User)
exports.joinQueue = async (req, res) => {
  try {
    const { queueId } = req.params;
    const { deviceId } = req.body;

    const queue = await Queue.findOne({ queueId, isActive: true });
    if (!queue) {
      return res.status(404).json({ success: false, message: 'Queue not found' });
    }

    const existing = await Token.findOne({ queueId, deviceId, status: 'waiting' });
    if (existing) {
      return res.json({ success: true, token: existing, message: 'Already in queue' });
    }

    const lastToken = await Token.findOne({ queueId }).sort({ tokenNumber: -1 });
    const tokenNumber = lastToken ? lastToken.tokenNumber + 1 : 1;

    const token = await Token.create({
      queueId,
      tokenNumber,
      deviceId
    });

    const waitingCount = await Token.countDocuments({ 
      queueId, 
      status: 'waiting',
      tokenNumber: { $lt: tokenNumber }
    });

    res.status(201).json({ 
      success: true, 
      token,
      position: waitingCount + 1,
      estimatedWait: waitingCount * queue.avgTimePerPerson
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Queue Status
exports.getQueueStatus = async (req, res) => {
  try {
    const { queueId, deviceId } = req.params;

    const queue = await Queue.findOne({ queueId });
    if (!queue) {
      return res.status(404).json({ success: false, message: 'Queue not found' });
    }

    const token = await Token.findOne({ queueId, deviceId, status: 'waiting' });
    if (!token) {
      return res.status(404).json({ success: false, message: 'Token not found' });
    }

    const position = await Token.countDocuments({
      queueId,
      status: 'waiting',
      tokenNumber: { $lt: token.tokenNumber }
    });

    res.json({
      success: true,
      token,
      position: position + 1,
      currentNumber: queue.currentNumber,
      estimatedWait: position * queue.avgTimePerPerson
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Call Next (Admin)
exports.callNext = async (req, res) => {
  try {
    const { queueId } = req.params;

    const nextToken = await Token.findOne({ 
      queueId, 
      status: 'waiting' 
    }).sort({ tokenNumber: 1 });

    if (!nextToken) {
      return res.json({ success: false, message: 'No one in queue' });
    }

    nextToken.status = 'notified';
    nextToken.notifiedAt = new Date();
    await nextToken.save();

    await Queue.findOneAndUpdate(
      { queueId },
      { 
        currentNumber: nextToken.tokenNumber,
        $inc: { totalServed: 1 }
      }
    );

    res.json({ success: true, token: nextToken });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Admin Dashboard Data
exports.getAdminData = async (req, res) => {
  try {
    const { queueId } = req.params;

    const queue = await Queue.findOne({ queueId });
    const waiting = await Token.countDocuments({ queueId, status: 'waiting' });
    const served = await Token.countDocuments({ queueId, status: 'served' });

    res.json({
      success: true,
      queue,
      stats: { waiting, served, totalServed: queue.totalServed }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
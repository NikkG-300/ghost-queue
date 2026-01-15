const Token = require('../models/Token');
const Queue = require('../models/Queue');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('✅ User connected:', socket.id);

    // Join queue room
    socket.on('join-queue', async (data) => {
      const { queueId, deviceId } = data;
      socket.join(queueId);
      console.log(`User ${deviceId} joined queue ${queueId}`);

      // Send current position
      const token = await Token.findOne({ queueId, deviceId, status: 'waiting' });
      if (token) {
        const position = await Token.countDocuments({
          queueId,
          status: 'waiting',
          tokenNumber: { $lt: token.tokenNumber }
        });
        socket.emit('position-update', { position: position + 1, tokenNumber: token.tokenNumber });
      }
    });

    // Admin calls next
    socket.on('call-next', async (data) => {
      const { queueId } = data;

      const nextToken = await Token.findOne({ 
        queueId, 
        status: 'waiting' 
      }).sort({ tokenNumber: 1 });

      if (nextToken) {
        nextToken.status = 'notified';
        nextToken.notifiedAt = new Date();
        await nextToken.save();

        await Queue.findOneAndUpdate(
          { queueId },
          { currentNumber: nextToken.tokenNumber, $inc: { totalServed: 1 } }
        );

        // Notify the specific user
        io.to(queueId).emit('your-turn', { 
          tokenNumber: nextToken.tokenNumber,
          deviceId: nextToken.deviceId 
        });

        // Update everyone's position
        io.to(queueId).emit('queue-updated', { 
          currentNumber: nextToken.tokenNumber 
        });
      }
    });

    socket.on('disconnect', () => {
      console.log('❌ User disconnected:', socket.id);
    });
  });
};
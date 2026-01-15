require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const queueRoutes = require('./routes/queue.routes');
const setupQueueSocket = require('./sockets/queueSocket');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ghostqueue')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Routes
app.use('/api/queue', queueRoutes);

// Socket.IO Setup
setupQueueSocket(io);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Ghost Queue Server Running' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => {  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
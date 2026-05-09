require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Route imports
const authRoutes = require('./routes/auth');
const programRoutes = require('./routes/programs');
const applicationRoutes = require('./routes/applications');
const donationRoutes = require('./routes/donations');
const notificationRoutes = require('./routes/notifications');
const announcementRoutes = require('./routes/announcements');
const responseRoutes = require('./routes/responses');
const uploadRoutes = require('./routes/upload');
const userRoutes = require('./routes/users');
const chatRoutes = require('./routes/chat');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ MongoDB Error:', err));

// Socket.io Real-time Chat
const connectedUsers = {};

io.on('connection', (socket) => {
  console.log('🔌 User connected:', socket.id);

  socket.on('register', (userId) => {
    connectedUsers[userId] = socket.id;
    io.emit('onlineUsers', Object.keys(connectedUsers));
    console.log(`User ${userId} registered with socket ${socket.id}`);
  });

  socket.on('sendMessage', (data) => {
    const { toUserId, message } = data;
    const targetSocketId = connectedUsers[toUserId];
    if (targetSocketId) {
      io.to(targetSocketId).emit('receiveMessage', message);
    }
    socket.emit('receiveMessage', message);
  });

  socket.on('disconnect', () => {
    for (const userId in connectedUsers) {
      if (connectedUsers[userId] === socket.id) {
        delete connectedUsers[userId];
        break;
      }
    }
    io.emit('onlineUsers', Object.keys(connectedUsers));
    console.log('🔌 User disconnected:', socket.id);
  });
});

// Make io accessible to routes
app.set('io', io);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/programs', programRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/responses', responseRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'EmpowerHub API is running' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 EmpowerHub Server running on port ${PORT}`);
});

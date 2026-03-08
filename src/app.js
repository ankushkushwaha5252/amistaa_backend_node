require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.use(express.json());

const adminRouter = require('../admin/index');
app.use(adminJs.options.rootPath, adminRouter);

// Routes
const userRoutes = require('./api/v1/user.routes');
app.use('/api/v1/users', userRoutes);

// WebRTC Socket.IO setup
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: '*' },
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('call-user', (data) => {
    io.to(data.to).emit('call-made', { offer: data.offer, from: socket.id });
  });

  socket.on('make-answer', (data) => {
    io.to(data.to).emit('answer-made', { answer: data.answer, from: socket.id });
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
/**
 * Express + Socket.IO Server for Real-time Messaging App
 * Handles user connections, message broadcasting, and typing indicators
 */

const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
const users = new Map(); // Map of socket.id -> user data
const messages = []; // Array to store all messages
const typingUsers = new Set(); // Set of users currently typing

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', users: users.size, messages: messages.length });
});

// Get all messages (for when user joins)
app.get('/api/messages', (req, res) => {
  res.json({ messages });
});

/**
 * Socket.IO Connection Handler
 * Manages real-time communication between clients
 */
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);

  /**
   * Handle user login/join
   * Stores user data and broadcasts updated user list
   */
  socket.on('user:join', (userData) => {
    const user = {
      id: socket.id,
      username: userData.username,
      email: userData.email || '',
      joinedAt: new Date().toISOString(),
      online: true
    };

    users.set(socket.id, user);
    
    // Send chat history to the newly joined user
    socket.emit('messages:history', messages);
    
    // Broadcast updated user list to all clients
    io.emit('users:list', Array.from(users.values()));
    
    // Notify others that a new user joined
    socket.broadcast.emit('user:joined', {
      user,
      message: `${user.username} joined the chat`
    });

    console.log(`User joined: ${user.username} (${socket.id})`);
  });

  /**
   * Handle new messages
   * Stores message and broadcasts to all clients
   */
  socket.on('message:send', (messageData) => {
    const user = users.get(socket.id);
    
    if (!user) {
      socket.emit('error', { message: 'User not authenticated' });
      return;
    }

    const message = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: messageData.text,
      sender: {
        id: user.id,
        username: user.username
      },
      timestamp: new Date().toISOString(),
      type: messageData.type || 'text'
    };

    messages.push(message);
    
    // Broadcast message to all connected clients
    io.emit('message:received', message);
    
    console.log(`Message from ${user.username}: ${message.text}`);
  });

  /**
   * Handle typing indicator
   * Notifies other users when someone is typing
   */
  socket.on('typing:start', () => {
    const user = users.get(socket.id);
    if (user) {
      typingUsers.add(user.username);
      socket.broadcast.emit('user:typing', {
        username: user.username,
        isTyping: true
      });
    }
  });

  socket.on('typing:stop', () => {
    const user = users.get(socket.id);
    if (user) {
      typingUsers.delete(user.username);
      socket.broadcast.emit('user:typing', {
        username: user.username,
        isTyping: false
      });
    }
  });

  /**
   * Handle user disconnect
   * Removes user from active list and notifies others
   */
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    
    if (user) {
      users.delete(socket.id);
      typingUsers.delete(user.username);
      
      // Broadcast updated user list
      io.emit('users:list', Array.from(users.values()));
      
      // Notify others that user left
      io.emit('user:left', {
        user,
        message: `${user.username} left the chat`
      });

      console.log(`User disconnected: ${user.username} (${socket.id})`);
    } else {
      console.log(`Client disconnected: ${socket.id}`);
    }
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📡 WebSocket server is ready`);
});

module.exports = { app, io };

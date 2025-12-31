/**
 * Socket.IO Service
 * Handles WebSocket connection and events
 */

import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

/**
 * Initialize socket connection
 */
export const initializeSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });
  }
  return socket;
};

/**
 * Get current socket instance
 */
export const getSocket = () => {
  if (!socket) {
    return initializeSocket();
  }
  return socket;
};

/**
 * Connect socket
 */
export const connect = () => {
  if (socket && !socket.connected) {
    socket.connect();
  }
};

/**
 * Disconnect socket
 */
export const disconnect = () => {
  if (socket && socket.connected) {
    socket.disconnect();
  }
};

/**
 * Emit user join event
 */
export const joinChat = (userData) => {
  if (socket) {
    socket.emit('user:join', userData);
  }
};

/**
 * Send a message
 */
export const sendMessage = (messageData) => {
  if (socket) {
    socket.emit('message:send', messageData);
  }
};

/**
 * Emit typing start event
 */
export const startTyping = () => {
  if (socket) {
    socket.emit('typing:start');
  }
};

/**
 * Emit typing stop event
 */
export const stopTyping = () => {
  if (socket) {
    socket.emit('typing:stop');
  }
};

export default {
  initializeSocket,
  getSocket,
  connect,
  disconnect,
  joinChat,
  sendMessage,
  startTyping,
  stopTyping
};

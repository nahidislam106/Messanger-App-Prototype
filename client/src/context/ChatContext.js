/**
 * Chat Context
 * Manages chat state, messages, users, and Socket.IO communication
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import * as socketService from '../services/socket';

const ChatContext = createContext(null);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Initialize socket connection and set up event listeners
   */
  useEffect(() => {
    if (!isAuthenticated() || !user) {
      return;
    }

    const socket = socketService.initializeSocket();

    // Connection events
    socket.on('connect', () => {
      console.log('Connected to server');
      setConnected(true);
      setError(null);
      // Join chat with user data
      socketService.joinChat({
        username: user.username,
        email: user.email
      });
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnected(false);
    });

    socket.on('connect_error', (err) => {
      console.error('Connection error:', err);
      setError('Failed to connect to chat server');
    });

    // Message events
    socket.on('messages:history', (history) => {
      setMessages(history);
    });

    socket.on('message:received', (message) => {
      setMessages(prev => [...prev, message]);
    });

    // User events
    socket.on('users:list', (userList) => {
      setUsers(userList);
    });

    socket.on('user:joined', (data) => {
      // Show system message
      const systemMessage = {
        id: `system-${Date.now()}`,
        text: data.message,
        type: 'system',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, systemMessage]);
    });

    socket.on('user:left', (data) => {
      // Show system message
      const systemMessage = {
        id: `system-${Date.now()}`,
        text: data.message,
        type: 'system',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, systemMessage]);
    });

    // Typing events
    socket.on('user:typing', (data) => {
      if (data.isTyping) {
        setTypingUsers(prev => {
          if (!prev.includes(data.username)) {
            return [...prev, data.username];
          }
          return prev;
        });
      } else {
        setTypingUsers(prev => prev.filter(name => name !== data.username));
      }
    });

    // Error handling
    socket.on('error', (err) => {
      console.error('Socket error:', err);
      setError(err.message || 'An error occurred');
    });

    // Connect socket
    socketService.connect();

    // Cleanup on unmount
    return () => {
      socketService.disconnect();
      socket.removeAllListeners();
    };
  }, [user, isAuthenticated]);

  /**
   * Send a new message
   */
  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;

    socketService.sendMessage({
      text: text.trim(),
      type: 'text'
    });
  }, []);

  /**
   * Notify server that user is typing
   */
  const startTyping = useCallback(() => {
    socketService.startTyping();
  }, []);

  /**
   * Notify server that user stopped typing
   */
  const stopTyping = useCallback(() => {
    socketService.stopTyping();
  }, []);

  const value = {
    messages,
    users,
    typingUsers,
    connected,
    error,
    sendMessage,
    startTyping,
    stopTyping
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContext;

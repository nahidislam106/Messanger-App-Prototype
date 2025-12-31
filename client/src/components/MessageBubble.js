/**
 * Message Bubble Component
 * Displays individual message with sender info and timestamp
 */

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { formatTimestamp } from '../utils/dateUtils';
import '../styles/MessageBubble.css';

const MessageBubble = ({ message }) => {
  const { user } = useAuth();
  
  // System messages (user joined/left)
  if (message.type === 'system') {
    return (
      <div className="message-system">
        <span className="system-text">{message.text}</span>
        <span className="message-time">{formatTimestamp(message.timestamp)}</span>
      </div>
    );
  }

  // Check if message is from current user
  const isOwnMessage = message.sender?.username === user?.username;

  return (
    <div className={`message-bubble ${isOwnMessage ? 'own' : 'other'}`}>
      {!isOwnMessage && (
        <div className="message-avatar">
          {message.sender?.username?.charAt(0).toUpperCase()}
        </div>
      )}
      
      <div className="message-content">
        {!isOwnMessage && (
          <div className="message-sender">{message.sender?.username}</div>
        )}
        
        <div className="message-text">{message.text}</div>
        
        <div className="message-timestamp">
          {formatTimestamp(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

/**
 * Chat Room Page Component
 * Main chat interface with message list, input, and user list
 */

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { useTheme } from '../context/ThemeContext';
import ChatHeader from '../components/ChatHeader';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';
import UserList from '../components/UserList';
import TypingIndicator from '../components/TypingIndicator';
import '../styles/ChatRoom.css';

const ChatRoom = () => {
  const { user } = useAuth();
  const { connected, error } = useChat();
  const { theme } = useTheme();

  return (
    <div className={`chat-room ${theme}`}>
      <ChatHeader />
      
      <div className="chat-container">
        <div className="chat-main">
          {!connected && (
            <div className="connection-status">
              <div className="status-icon">⚠️</div>
              <p>Connecting to chat server...</p>
            </div>
          )}
          
          {error && (
            <div className="error-banner">
              <span>❌</span> {error}
            </div>
          )}
          
          <MessageList />
          <TypingIndicator />
          <MessageInput />
        </div>
        
        <UserList />
      </div>
    </div>
  );
};

export default ChatRoom;

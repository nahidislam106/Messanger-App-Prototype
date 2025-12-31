/**
 * Chat Header Component
 * Displays app title, theme toggle, and logout button
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import '../styles/ChatHeader.css';

const ChatHeader = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="chat-header">
      <div className="header-left">
        <div className="app-logo">💬</div>
        <div className="header-info">
          <h1>ChatApp</h1>
          <span className="user-name">@{user?.username}</span>
        </div>
      </div>
      
      <div className="header-right">
        <button 
          className="icon-button theme-toggle" 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        
        <button 
          className="logout-button" 
          onClick={handleLogout}
          title="Logout"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default ChatHeader;

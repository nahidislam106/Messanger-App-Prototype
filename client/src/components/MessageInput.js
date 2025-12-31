/**
 * Message Input Component
 * Input field for composing and sending messages with typing indicator
 */

import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import '../styles/MessageInput.css';

const MessageInput = () => {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const { sendMessage, startTyping, stopTyping } = useChat();
  const typingTimeoutRef = useRef(null);
  const inputRef = useRef(null);

  // Common emojis for quick access
  const commonEmojis = ['😀', '😂', '❤️', '👍', '🎉', '🔥', '✨', '💯', '👋', '🤔'];

  /**
   * Handle typing indicator
   */
  useEffect(() => {
    if (message.length > 0) {
      startTyping();
      
      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      // Set timeout to stop typing after 2 seconds of inactivity
      typingTimeoutRef.current = setTimeout(() => {
        stopTyping();
      }, 2000);
    } else {
      stopTyping();
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [message, startTyping, stopTyping]);

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
      stopTyping();
      inputRef.current?.focus();
    }
  };

  /**
   * Handle emoji selection
   */
  const handleEmojiClick = (emoji) => {
    setMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  };

  /**
   * Handle key press (Enter to send, Shift+Enter for new line)
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="message-input-container">
      {showEmojiPicker && (
        <div className="emoji-picker">
          {commonEmojis.map((emoji, index) => (
            <button
              key={index}
              className="emoji-button"
              onClick={() => handleEmojiClick(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="message-input-form">
        <button
          type="button"
          className="emoji-toggle-button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          title="Add emoji"
        >
          😊
        </button>
        
        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="message-input"
          autoComplete="off"
        />
        
        <button
          type="submit"
          className="send-button"
          disabled={!message.trim()}
          title="Send message"
        >
          ➤
        </button>
      </form>
    </div>
  );
};

export default MessageInput;

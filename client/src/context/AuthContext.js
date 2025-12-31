/**
 * Authentication Context
 * Manages user authentication state and provides auth methods
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('chatUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('chatUser');
      }
    }
    setLoading(false);
  }, []);

  /**
   * Login user with username and optional email
   */
  const login = (username, email = '') => {
    const userData = {
      username: username.trim(),
      email: email.trim(),
      id: `user-${Date.now()}`,
      loggedInAt: new Date().toISOString()
    };
    
    setUser(userData);
    localStorage.setItem('chatUser', JSON.stringify(userData));
    return userData;
  };

  /**
   * Logout user and clear session
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('chatUser');
  };

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = () => {
    return user !== null;
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

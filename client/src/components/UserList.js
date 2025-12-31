/**
 * User List Component
 * Displays list of online users in the sidebar
 */

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import '../styles/UserList.css';

const UserList = () => {
  const { user: currentUser } = useAuth();
  const { users } = useChat();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <aside className={`user-list ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="user-list-header">
        <h3>
          <span className="online-indicator"></span>
          Online ({users.length})
        </h3>
        <button 
          className="collapse-button" 
          onClick={toggleCollapse}
          title={isCollapsed ? 'Expand' : 'Collapse'}
        >
          {isCollapsed ? '◀' : '▶'}
        </button>
      </div>
      
      {!isCollapsed && (
        <div className="user-list-content">
          {users.length === 0 ? (
            <div className="no-users">
              <p>No users online</p>
            </div>
          ) : (
            <ul className="users">
              {users.map((user) => (
                <li 
                  key={user.id} 
                  className={`user-item ${user.username === currentUser?.username ? 'current-user' : ''}`}
                >
                  <div className="user-avatar">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="user-info">
                    <span className="user-username">
                      {user.username}
                      {user.username === currentUser?.username && ' (You)'}
                    </span>
                    <span className="user-status">
                      <span className="status-dot online"></span>
                      Online
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </aside>
  );
};

export default UserList;

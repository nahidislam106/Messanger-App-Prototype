# 🏗️ Architecture Overview

This document explains the architecture and data flow of the Real-time Messaging Application.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (React)                        │
│                     http://localhost:3000                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  Components  │  │   Context    │      │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤      │
│  │ - Login      │  │ - ChatHeader │  │ - AuthCtx    │      │
│  │ - ChatRoom   │  │ - MessageList│  │ - ChatCtx    │      │
│  │              │  │ - MessageBub │  │ - ThemeCtx   │      │
│  │              │  │ - UserList   │  │              │      │
│  │              │  │ - MsgInput   │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────────────────────────────────────────┐       │
│  │           Socket.IO Client Service               │       │
│  │  - Connection management                         │       │
│  │  - Event emission/listening                      │       │
│  └──────────────────────────────────────────────────┘       │
│                           │                                  │
└───────────────────────────┼──────────────────────────────────┘
                            │
                    WebSocket Connection
                    (Socket.IO Protocol)
                            │
┌───────────────────────────┼──────────────────────────────────┐
│                           ▼                                   │
│                    SERVER (Node.js)                          │
│                   http://localhost:5000                      │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │              Express.js Server                     │     │
│  │  - CORS middleware                                 │     │
│  │  - JSON parsing                                    │     │
│  │  - Health check endpoint                           │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │            Socket.IO Server                        │     │
│  │  ┌──────────────────────────────────────────────┐ │     │
│  │  │  Event Handlers:                             │ │     │
│  │  │  • user:join    - User connects              │ │     │
│  │  │  • message:send - New message                │ │     │
│  │  │  • typing:start - User starts typing         │ │     │
│  │  │  • typing:stop  - User stops typing          │ │     │
│  │  │  • disconnect   - User leaves                │ │     │
│  │  └──────────────────────────────────────────────┘ │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │           In-Memory Data Storage                   │     │
│  │  ┌──────────────┐  ┌──────────────┐              │     │
│  │  │   Users Map  │  │  Messages    │              │     │
│  │  │  (socket.id  │  │   Array      │              │     │
│  │  │   -> user)   │  │              │              │     │
│  │  └──────────────┘  └──────────────┘              │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. User Login Flow

```
┌──────┐         ┌────────┐         ┌────────┐         ┌────────┐
│User  │         │ Login  │         │  Auth  │         │ Socket │
│Input │         │  Page  │         │Context │         │Service │
└──┬───┘         └───┬────┘         └───┬────┘         └───┬────┘
   │                 │                  │                   │
   │ Enter username  │                  │                   │
   ├────────────────►│                  │                   │
   │                 │   login()        │                   │
   │                 ├─────────────────►│                   │
   │                 │                  │ Save user         │
   │                 │                  ├──────────────┐    │
   │                 │                  │              │    │
   │                 │                  │◄─────────────┘    │
   │                 │                  │                   │
   │                 │ Navigate to chat │                   │
   │                 ├──────────────────┼──────────────────►│
   │                 │                  │                   │
   │                 │                  │  user:join event  │
   │                 │                  │                   │
   │                 │◄─────────────────┴───────────────────┤
   │                 │         Redirect to ChatRoom         │
```

### 2. Message Send/Receive Flow

```
User A                   Client A              Server              Client B                   User B
  │                         │                     │                    │                         │
  │ Type message            │                     │                    │                         │
  ├────────────────────────►│                     │                    │                         │
  │                         │                     │                    │                         │
  │                         │ typing:start        │                    │                         │
  │                         ├────────────────────►│                    │                         │
  │                         │                     │ user:typing        │                         │
  │                         │                     ├───────────────────►│                         │
  │                         │                     │                    │ Show typing indicator   │
  │                         │                     │                    ├────────────────────────►│
  │                         │                     │                    │                         │
  │ Press Enter             │                     │                    │                         │
  ├────────────────────────►│                     │                    │                         │
  │                         │ message:send        │                    │                         │
  │                         ├────────────────────►│                    │                         │
  │                         │                     │ Store message      │                         │
  │                         │                     ├───────────┐        │                         │
  │                         │                     │           │        │                         │
  │                         │                     │◄──────────┘        │                         │
  │                         │                     │                    │                         │
  │                         │ message:received    │ message:received   │                         │
  │                         │◄────────────────────┼───────────────────►│                         │
  │                         │                     │                    │                         │
  │ Display message         │                     │                    │ Display message         │
  │◄────────────────────────┤                     │                    ├────────────────────────►│
  │                         │                     │                    │                         │
  │                         │ typing:stop         │                    │                         │
  │                         ├────────────────────►│                    │                         │
  │                         │                     │ user:typing        │                         │
  │                         │                     ├───────────────────►│                         │
  │                         │                     │                    │ Hide typing indicator   │
  │                         │                     │                    ├────────────────────────►│
```

### 3. User Connection/Disconnection Flow

```
┌────────┐         ┌────────┐         ┌────────┐
│Client  │         │Server  │         │Other   │
│        │         │        │         │Clients │
└───┬────┘         └───┬────┘         └───┬────┘
    │                  │                  │
    │ Connect          │                  │
    ├─────────────────►│                  │
    │                  │                  │
    │ user:join        │                  │
    ├─────────────────►│                  │
    │                  │ Store user       │
    │                  ├──────────┐       │
    │                  │          │       │
    │                  │◄─────────┘       │
    │                  │                  │
    │ messages:history │                  │
    │◄─────────────────┤                  │
    │                  │                  │
    │ users:list       │ users:list       │
    │◄─────────────────┼─────────────────►│
    │                  │                  │
    │                  │ user:joined      │
    │                  ├─────────────────►│
    │                  │                  │
    │     ...chat...   │                  │
    │                  │                  │
    │ Disconnect       │                  │
    ├─────────────────►│                  │
    │                  │ Remove user      │
    │                  ├──────────┐       │
    │                  │          │       │
    │                  │◄─────────┘       │
    │                  │                  │
    │                  │ users:list       │
    │                  ├─────────────────►│
    │                  │                  │
    │                  │ user:left        │
    │                  ├─────────────────►│
```

## Component Hierarchy

```
App
├── ThemeProvider
│   └── AuthProvider
│       └── ChatProvider
│           └── Router
│               ├── Route: /login
│               │   └── Login
│               │
│               └── Route: /chat (Protected)
│                   └── ChatRoom
│                       ├── ChatHeader
│                       │   ├── Logo
│                       │   ├── ThemeToggle
│                       │   └── LogoutButton
│                       │
│                       └── ChatContainer
│                           ├── ChatMain
│                           │   ├── MessageList
│                           │   │   └── MessageBubble (multiple)
│                           │   │
│                           │   ├── TypingIndicator
│                           │   │
│                           │   └── MessageInput
│                           │       ├── EmojiPicker
│                           │       └── SendButton
│                           │
│                           └── UserList
│                               └── UserItem (multiple)
```

## State Management

### Context Providers

#### 1. AuthContext
- **Purpose:** Manages user authentication state
- **State:**
  - `user` - Current user object
  - `loading` - Authentication loading state
- **Methods:**
  - `login(username, email)` - Log in user
  - `logout()` - Log out user
  - `isAuthenticated()` - Check auth status
- **Persistence:** localStorage

#### 2. ChatContext
- **Purpose:** Manages chat state and Socket.IO
- **State:**
  - `messages` - Array of all messages
  - `users` - Array of online users
  - `typingUsers` - Array of users currently typing
  - `connected` - Socket connection status
  - `error` - Error messages
- **Methods:**
  - `sendMessage(text)` - Send a message
  - `startTyping()` - Emit typing start event
  - `stopTyping()` - Emit typing stop event

#### 3. ThemeContext
- **Purpose:** Manages light/dark theme
- **State:**
  - `theme` - Current theme ('light' or 'dark')
  - `isDark` - Boolean helper
- **Methods:**
  - `toggleTheme()` - Switch themes
- **Persistence:** localStorage + system preference

## Socket.IO Events

### Client Emits
| Event | Payload | Description |
|-------|---------|-------------|
| `user:join` | `{username, email}` | User joins chat |
| `message:send` | `{text, type}` | Send new message |
| `typing:start` | - | User starts typing |
| `typing:stop` | - | User stops typing |

### Server Emits
| Event | Payload | Description |
|-------|---------|-------------|
| `messages:history` | `[messages]` | Chat history on join |
| `message:received` | `{id, text, sender, timestamp}` | New message broadcast |
| `users:list` | `[users]` | Updated user list |
| `user:joined` | `{user, message}` | User joined notification |
| `user:left` | `{user, message}` | User left notification |
| `user:typing` | `{username, isTyping}` | Typing status update |

## Security Considerations

### Current Implementation
- ✅ CORS configured for localhost
- ✅ Input validation for usernames
- ✅ Protected routes with authentication
- ✅ XSS protection through React's escaping

### Production Recommendations
- 🔒 Implement JWT authentication
- 🔒 Add rate limiting
- 🔒 Sanitize user inputs
- 🔒 Use HTTPS/WSS
- 🔒 Implement message content moderation
- 🔒 Add user session management
- 🔒 Environment-specific CORS policies

## Performance Optimizations

### Current
- ✅ Auto-scroll only when needed
- ✅ React.memo for message bubbles (can be added)
- ✅ Debounced typing indicators (2s timeout)
- ✅ Efficient socket event handling

### Future Improvements
- 📈 Message pagination/virtualization
- 📈 Message caching
- 📈 Lazy loading for user list
- 📈 WebP images for avatars
- 📈 Service workers for offline support
- 📈 Redis for session storage

## Technology Decisions

### Why React?
- Component-based architecture
- Rich ecosystem
- Excellent for real-time UI updates
- Context API for state management

### Why Socket.IO?
- Automatic fallbacks (WebSocket → polling)
- Built-in reconnection
- Room/namespace support
- Event-based communication
- Cross-browser compatibility

### Why Express?
- Lightweight and fast
- Easy integration with Socket.IO
- Middleware support
- Large community

### Why In-Memory Storage?
- Simple for demo/development
- Fast read/write operations
- Easy to migrate to database later
- No database setup required

## Scalability Path

### Current: Single Server
```
[Clients] → [Node.js Server] → [In-Memory Storage]
```

### Future: Horizontal Scaling
```
                          ┌─[Redis Pub/Sub]─┐
                          │                  │
[Clients] → [Load Balancer] → [Server 1] ───┤
            ↓               → [Server 2] ───┤
            ↓               → [Server N] ───┤
            ↓                                │
            └────────→ [Database] ←──────────┘
                      (MongoDB/PostgreSQL)
```

---

This architecture provides a solid foundation for a real-time messaging application that can be extended with additional features like file sharing, video calls, or group chats.

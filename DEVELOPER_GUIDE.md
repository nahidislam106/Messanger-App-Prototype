# 🛠️ Developer Guide

This guide helps developers understand, extend, and customize the Real-time Messaging Application.

## Table of Contents
1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Adding New Features](#adding-new-features)
4. [Customization Guide](#customization-guide)
5. [Common Tasks](#common-tasks)
6. [Testing](#testing)
7. [Deployment](#deployment)

---

## Getting Started

### Prerequisites
- Node.js 14+ and npm
- Basic knowledge of React, Express, and Socket.IO
- Code editor (VS Code recommended)

### Development Setup
```bash
# Clone/navigate to project
cd messanging

# Install dependencies
npm run install:all

# Start development servers
npm run dev
```

### Recommended VS Code Extensions
- ESLint
- Prettier
- ES7+ React/Redux/React-Native snippets
- Auto Rename Tag
- Path Intellisense

---

## Project Structure

```
client/src/
├── components/      # Reusable UI components
├── context/         # React Context providers (global state)
├── pages/          # Page-level components
├── services/       # External services (Socket.IO, APIs)
├── styles/         # CSS files
├── utils/          # Helper functions
└── App.js          # Main application component

server/
├── server.js       # Express + Socket.IO server
└── .env           # Environment variables
```

### Key Files

**Frontend:**
- `App.js` - Router setup and context providers
- `context/AuthContext.js` - Authentication logic
- `context/ChatContext.js` - Chat state and Socket.IO events
- `context/ThemeContext.js` - Theme management
- `services/socket.js` - Socket.IO client wrapper

**Backend:**
- `server.js` - Express server and Socket.IO handlers

---

## Adding New Features

### Example 1: Add Message Reactions (Emojis)

#### Backend Changes (server/server.js)

```javascript
// Add to socket events
socket.on('message:react', ({ messageId, reaction }) => {
  const user = users.get(socket.id);
  
  if (!user) return;
  
  // Find message and add reaction
  const message = messages.find(m => m.id === messageId);
  if (message) {
    if (!message.reactions) {
      message.reactions = {};
    }
    
    if (!message.reactions[reaction]) {
      message.reactions[reaction] = [];
    }
    
    message.reactions[reaction].push(user.username);
    
    // Broadcast to all clients
    io.emit('message:reaction', { messageId, reaction, username: user.username });
  }
});
```

#### Frontend Changes

**1. Update ChatContext (client/src/context/ChatContext.js):**

```javascript
// Add to socket listeners
socket.on('message:reaction', (data) => {
  setMessages(prev => prev.map(msg => {
    if (msg.id === data.messageId) {
      const reactions = msg.reactions || {};
      if (!reactions[data.reaction]) {
        reactions[data.reaction] = [];
      }
      reactions[data.reaction].push(data.username);
      return { ...msg, reactions };
    }
    return msg;
  }));
});

// Add method
const addReaction = useCallback((messageId, reaction) => {
  socketService.getSocket().emit('message:react', { messageId, reaction });
}, []);
```

**2. Update MessageBubble component:**

```javascript
const MessageBubble = ({ message }) => {
  const { addReaction } = useChat();
  
  return (
    <div className="message-bubble">
      {/* existing message content */}
      
      {/* Add reactions UI */}
      <div className="message-reactions">
        {message.reactions && Object.entries(message.reactions).map(([emoji, users]) => (
          <button 
            key={emoji}
            className="reaction-badge"
            onClick={() => addReaction(message.id, emoji)}
          >
            {emoji} {users.length}
          </button>
        ))}
        <button 
          className="add-reaction"
          onClick={() => addReaction(message.id, '❤️')}
        >
          +
        </button>
      </div>
    </div>
  );
};
```

### Example 2: Add Private Messaging (DMs)

#### Backend Changes

```javascript
// Add to socket events
socket.on('message:private', ({ recipientId, text }) => {
  const sender = users.get(socket.id);
  
  if (!sender) return;
  
  const message = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    text,
    sender: {
      id: sender.id,
      username: sender.username
    },
    recipient: recipientId,
    timestamp: new Date().toISOString(),
    type: 'private'
  };
  
  // Send to recipient
  io.to(recipientId).emit('message:private:received', message);
  
  // Send back to sender
  socket.emit('message:private:received', message);
});
```

#### Frontend Changes

**Add DM Context and components (similar to ChatContext)**

### Example 3: Add File Upload

#### Backend Changes

```javascript
// Install multer
npm install multer

// In server.js
const multer = require('multer');
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`
  });
});
```

#### Frontend Changes

```javascript
// In MessageInput component
const handleFileUpload = async (e) => {
  const file = e.target.files[0];
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  });
  
  const data = await response.json();
  
  sendMessage({
    text: file.name,
    type: 'file',
    fileUrl: data.url
  });
};
```

---

## Customization Guide

### Change Color Scheme

Edit `client/src/styles/App.css`:

```css
:root {
  --primary-color: #6c5ce7;  /* Change to your brand color */
  --primary-hover: #5f50d6;
  /* ... other colors */
}
```

### Add Custom Emoji Set

Edit `client/src/components/MessageInput.js`:

```javascript
const commonEmojis = [
  '😀', '😂', '❤️', '👍', '🎉', 
  '🔥', '✨', '💯', '👋', '🤔',
  '🚀', '💪', '🎯', '⭐', '🌟'  // Add more
];
```

### Customize Message Bubble Style

Edit `client/src/styles/MessageBubble.css`:

```css
.message-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  padding: 12px 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
```

### Add Sound Notifications

```javascript
// In ChatContext.js
const playSound = () => {
  const audio = new Audio('/notification.mp3');
  audio.play();
};

// In message:received listener
socket.on('message:received', (message) => {
  setMessages(prev => [...prev, message]);
  
  // Play sound if not own message
  if (message.sender.username !== user.username) {
    playSound();
  }
});
```

---

## Common Tasks

### Add Database Support (MongoDB)

**1. Install mongoose:**
```bash
cd server
npm install mongoose
```

**2. Create models (server/models/Message.js):**
```javascript
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  text: String,
  sender: {
    id: String,
    username: String
  },
  timestamp: { type: Date, default: Date.now },
  type: { type: String, default: 'text' }
});

module.exports = mongoose.model('Message', messageSchema);
```

**3. Connect to MongoDB (server/server.js):**
```javascript
const mongoose = require('mongoose');
const Message = require('./models/Message');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost/chatapp');

// Replace in-memory messages array
socket.on('message:send', async (messageData) => {
  const message = new Message({
    text: messageData.text,
    sender: {
      id: user.id,
      username: user.username
    }
  });
  
  await message.save();
  io.emit('message:received', message);
});
```

### Add User Authentication

**1. Install packages:**
```bash
cd server
npm install bcrypt jsonwebtoken
```

**2. Create auth routes:**
```javascript
// server/routes/auth.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Save user to database
  // ...
  
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
  res.json({ token, user });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Find user in database
  // Verify password with bcrypt.compare()
  // Return token
});
```

### Add Message Persistence

Messages are already stored in memory. To make them persistent:

**Option 1: File Storage**
```javascript
const fs = require('fs');

// Save messages to file
const saveMessages = () => {
  fs.writeFileSync('messages.json', JSON.stringify(messages));
};

// Load messages on server start
const loadMessages = () => {
  if (fs.existsSync('messages.json')) {
    messages = JSON.parse(fs.readFileSync('messages.json'));
  }
};
```

**Option 2: Database (See above)**

### Add Rate Limiting

```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## Testing

### Frontend Testing

**Install testing libraries:**
```bash
cd client
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

**Example test (MessageBubble.test.js):**
```javascript
import { render, screen } from '@testing-library/react';
import MessageBubble from './MessageBubble';

test('renders message text', () => {
  const message = {
    id: '1',
    text: 'Hello World',
    sender: { username: 'testuser' },
    timestamp: new Date().toISOString()
  };
  
  render(<MessageBubble message={message} />);
  expect(screen.getByText('Hello World')).toBeInTheDocument();
});
```

### Backend Testing

**Install testing libraries:**
```bash
cd server
npm install --save-dev jest supertest
```

**Example test (server.test.js):**
```javascript
const request = require('supertest');
const { app } = require('./server');

describe('API Endpoints', () => {
  test('GET /api/health returns ok', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });
});
```

---

## Deployment

### Deploy to Heroku

**1. Create Procfile:**
```
web: node server/server.js
```

**2. Update server CORS:**
```javascript
const io = socketIO(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});
```

**3. Deploy:**
```bash
heroku create your-app-name
git push heroku main
heroku config:set CLIENT_URL=https://your-frontend.com
```

### Deploy Frontend to Vercel

```bash
cd client
npm run build
vercel
```

Update `client/src/services/socket.js`:
```javascript
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'https://your-backend.herokuapp.com';
```

### Deploy with Docker

**Create Dockerfile:**
```dockerfile
# Server Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY server/package*.json ./
RUN npm install
COPY server/ ./
EXPOSE 5000
CMD ["node", "server.js"]
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  server:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
  
  client:
    build: ./client
    ports:
      - "3000:3000"
    depends_on:
      - server
```

---

## Best Practices

### Code Style
- Use meaningful variable names
- Comment complex logic
- Keep components small and focused
- Follow React hooks rules
- Use async/await over callbacks

### Performance
- Memoize expensive computations
- Debounce user inputs
- Virtualize long lists
- Lazy load components
- Optimize images

### Security
- Validate all inputs
- Sanitize user content
- Use HTTPS in production
- Implement rate limiting
- Keep dependencies updated

### Git Workflow
```bash
# Feature branch workflow
git checkout -b feature/private-messages
# Make changes
git add .
git commit -m "Add private messaging feature"
git push origin feature/private-messages
# Create pull request
```

---

## Resources

### Documentation
- [React Docs](https://react.dev)
- [Socket.IO Docs](https://socket.io/docs/)
- [Express Docs](https://expressjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

### Tools
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Postman](https://www.postman.com/) - API testing
- [Socket.IO Admin UI](https://socket.io/docs/v4/admin-ui/)

### Community
- [Stack Overflow](https://stackoverflow.com/)
- [React Community](https://react.dev/community)
- [Socket.IO Community](https://socket.io/get-involved/)

---

## Troubleshooting

### Common Issues

**Socket connection fails:**
- Check server is running
- Verify CORS settings
- Check firewall/network settings

**Messages not appearing:**
- Check browser console for errors
- Verify socket events are emitted correctly
- Check network tab for WebSocket connection

**State not updating:**
- Ensure useState/useEffect dependencies are correct
- Check Context provider hierarchy
- Verify event listeners are attached

### Debug Tips

**Enable Socket.IO debugging:**
```javascript
// Client
localStorage.debug = 'socket.io-client:socket';

// Server
DEBUG=socket.io* node server.js
```

**React DevTools:**
- Inspect component props and state
- Check Context values
- Monitor re-renders

---

Happy coding! 🚀

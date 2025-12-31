# 💬 Real-time Messaging Application

A modern, feature-rich real-time messaging (chat) application built with React, Node.js, Express, and Socket.IO. Features include instant messaging, typing indicators, online user tracking, emoji support, and light/dark mode themes.

![Chat App](https://img.shields.io/badge/React-18.2.0-blue) ![Socket.IO](https://img.shields.io/badge/Socket.IO-4.6.1-green) ![Node.js](https://img.shields.io/badge/Node.js-Express-red)

## ✨ Features

### Frontend Features
- ⚛️ **React with Hooks** - Modern functional components
- 🎨 **Clean Modern UI** - WhatsApp/Discord-style chat interface
- 🌓 **Light/Dark Mode** - Toggle between themes with persistence
- 📱 **Responsive Design** - Works seamlessly on mobile and desktop
- 💬 **Message Bubbles** - Distinct styling for sender/receiver
- ⏱️ **Smart Timestamps** - Relative time formatting (e.g., "2m ago", "Yesterday")
- 😊 **Emoji Support** - Quick emoji picker with common emojis
- ✍️ **Typing Indicators** - See when others are typing
- 👥 **User List** - Online users sidebar with status indicators
- ⚡ **Auto-scroll** - Automatically scroll to latest messages
- 🔒 **Protected Routes** - Authentication-based navigation

### Backend Features
- 🚀 **Node.js + Express** - Fast and lightweight server
- 🔌 **Socket.IO** - Real-time WebSocket communication
- 💾 **In-memory Storage** - Messages and user data (easily expandable to MongoDB)
- 👤 **User Tracking** - Track connected users and their status
- 📡 **Event System** - Comprehensive socket event handling
- 🔄 **Auto-reconnection** - Handles connection drops gracefully

### Real-time Capabilities
- Instant message delivery
- Live typing indicators
- User connect/disconnect notifications
- Message history on join
- System notifications

## 📁 Project Structure

```
messanging/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── ChatHeader.js
│   │   │   ├── MessageBubble.js
│   │   │   ├── MessageInput.js
│   │   │   ├── MessageList.js
│   │   │   ├── ProtectedRoute.js
│   │   │   ├── TypingIndicator.js
│   │   │   └── UserList.js
│   │   ├── context/          # React Context providers
│   │   │   ├── AuthContext.js
│   │   │   ├── ChatContext.js
│   │   │   └── ThemeContext.js
│   │   ├── pages/            # Page components
│   │   │   ├── ChatRoom.js
│   │   │   └── Login.js
│   │   ├── services/         # API and Socket services
│   │   │   └── socket.js
│   │   ├── styles/           # CSS files
│   │   │   ├── App.css
│   │   │   ├── ChatHeader.css
│   │   │   ├── ChatRoom.css
│   │   │   ├── Login.css
│   │   │   ├── MessageBubble.css
│   │   │   ├── MessageInput.css
│   │   │   ├── MessageList.css
│   │   │   ├── TypingIndicator.css
│   │   │   └── UserList.css
│   │   ├── utils/            # Utility functions
│   │   │   └── dateUtils.js
│   │   ├── App.js            # Main App component
│   │   └── index.js          # Entry point
│   └── package.json
│
├── server/                    # Node.js backend
│   ├── server.js             # Express + Socket.IO server
│   ├── .env                  # Environment variables
│   └── package.json
│
├── package.json              # Root package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A modern web browser

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd messanging
   ```

2. **Install dependencies for both client and server**
   
   Option A - Install all at once (recommended):
   ```bash
   npm run install:all
   ```
   
   Option B - Install manually:
   ```bash
   # Install root dependencies
   npm install

   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

### Running the Application

#### Option 1: Run both client and server concurrently (Recommended)

From the root directory:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- React frontend on `http://localhost:3000`

#### Option 2: Run separately

**Terminal 1 - Start the backend server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start the React frontend:**
```bash
cd client
npm start
```

### First Use

1. Open your browser and navigate to `http://localhost:3000`
2. You'll see the login page
3. Enter a username (minimum 3 characters)
4. Optionally enter an email
5. Click "Join Chat"
6. Start messaging!

To test real-time features, open the app in multiple browser tabs or windows with different usernames.

## 🎯 How to Use

### Login
- Enter a username (required, min 3 characters)
- Email is optional
- Click "Join Chat" to enter the chat room

### Sending Messages
- Type your message in the input field at the bottom
- Press Enter or click the send button (➤)
- Your message appears instantly for all users

### Using Emojis
- Click the emoji button (😊) to open the emoji picker
- Select an emoji to add it to your message
- Common emojis: 😀 😂 ❤️ 👍 🎉 🔥 ✨ 💯 👋 🤔

### Theme Toggle
- Click the theme button (🌙/☀️) in the header
- Toggle between light and dark mode
- Your preference is saved automatically

### User List
- View all online users in the right sidebar
- Your username is highlighted
- Click the arrow (▶) to collapse/expand the sidebar

### Typing Indicators
- Start typing to let others know you're composing a message
- See when others are typing in real-time

### Message Timestamps
- All messages show relative timestamps
- Hover over timestamps for full date/time

## 🔧 Configuration

### Backend Configuration

Edit `server/.env`:
```env
PORT=5000
NODE_ENV=development
```

### Frontend Configuration

The React app automatically connects to `http://localhost:5000`. To change the backend URL, modify the `SOCKET_URL` in `client/src/services/socket.js`:

```javascript
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';
```

Or set an environment variable:
```bash
REACT_APP_SOCKET_URL=http://your-backend-url:port
```

## 📦 Building for Production

### Build the React app
```bash
cd client
npm run build
```

The optimized production build will be created in `client/build/`.

### Run the production server
```bash
cd server
npm start
```

## 🛠️ Technology Stack

### Frontend
- **React** 18.2.0 - UI library
- **React Router** 6.20.0 - Navigation and routing
- **Socket.IO Client** 4.6.1 - WebSocket client
- **Context API** - State management
- **CSS3** - Styling with CSS variables

### Backend
- **Node.js** - JavaScript runtime
- **Express** 4.18.2 - Web framework
- **Socket.IO** 4.6.1 - Real-time communication
- **CORS** 2.8.5 - Cross-origin resource sharing
- **dotenv** 16.3.1 - Environment variables

## 🔌 Socket.IO Events

### Client → Server
- `user:join` - User joins the chat
- `message:send` - Send a new message
- `typing:start` - User starts typing
- `typing:stop` - User stops typing

### Server → Client
- `connect` - Connection established
- `disconnect` - Connection lost
- `messages:history` - Receive chat history
- `message:received` - New message received
- `users:list` - Updated user list
- `user:joined` - User joined notification
- `user:left` - User left notification
- `user:typing` - Typing status update
- `error` - Error message

## 🎨 Customization

### Colors and Themes

Edit CSS variables in `client/src/styles/App.css`:

```css
:root {
  --primary-color: #0084ff;
  --background-color: #f5f7fa;
  --surface-color: #ffffff;
  /* ... more variables */
}

body.dark {
  --background-color: #18191a;
  --surface-color: #242526;
  /* ... dark theme overrides */
}
```

### Adding Database Support

To add MongoDB support:

1. Install mongoose:
   ```bash
   cd server
   npm install mongoose
   ```

2. Replace in-memory arrays with MongoDB collections
3. Update `server.js` to connect to MongoDB
4. Create Message and User models

## 🐛 Troubleshooting

### Connection Issues

**Problem:** Can't connect to the server
**Solution:** 
- Ensure the server is running on port 5000
- Check if another process is using port 5000
- Verify CORS settings in `server/server.js`

### Messages Not Appearing

**Problem:** Messages don't show up in real-time
**Solution:**
- Check browser console for errors
- Verify Socket.IO connection status
- Ensure both client and server are running
- Try refreshing the page

### Port Already in Use

**Problem:** Port 3000 or 5000 is already in use
**Solution:**
- Kill the process using the port:
  ```bash
  # Linux/Mac
  lsof -ti:5000 | xargs kill -9
  
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```
- Or change the port in configuration files

## 📝 Development Notes

### Code Style
- Uses functional components with hooks
- Context API for global state
- Async/await for asynchronous operations
- Clean, commented code following best practices

### Future Enhancements
- [ ] Private messaging (DM)
- [ ] Message reactions
- [ ] File/image sharing
- [ ] Message search
- [ ] User profiles with avatars
- [ ] Message editing and deletion
- [ ] Notification sounds
- [ ] MongoDB integration
- [ ] User authentication with JWT
- [ ] Chat rooms/channels

## 📄 License

MIT License - feel free to use this project for learning or building your own applications!

## 👥 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 🙏 Acknowledgments

- Socket.IO for real-time communication
- React team for the amazing framework
- Express.js for the server framework

---

**Happy Chatting! 💬**

For questions or issues, please open an issue on the repository.

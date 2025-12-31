# 🚀 Quick Start Guide

Get your real-time chat app running in 3 easy steps!

## Step 1: Install Dependencies

### Option A: Using setup script (Recommended)

**Linux/Mac:**
```bash
./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Option B: Manual installation
```bash
npm run install:all
```

## Step 2: Start the Application

### Run both client and server together:
```bash
npm run dev
```

This starts:
- 🔵 Backend server: http://localhost:5000
- ⚛️ React frontend: http://localhost:3000

### Or run separately in different terminals:

**Terminal 1 (Backend):**
```bash
npm run server
```

**Terminal 2 (Frontend):**
```bash
npm run client
```

## Step 3: Start Chatting!

1. Open http://localhost:3000 in your browser
2. Enter a username (min 3 characters)
3. Click "Join Chat"
4. Start messaging!

💡 **Tip:** Open multiple browser tabs/windows with different usernames to test real-time features!

## 🎯 What You Can Do

- ✉️ Send instant messages
- 😊 Use emoji picker
- 👁️ See who's online
- ✍️ View typing indicators
- 🌓 Toggle light/dark mode
- 📱 Use on mobile or desktop

## 🐛 Common Issues

**Port already in use?**
```bash
# Change the port in server/.env
PORT=5001
```

**Can't connect?**
- Make sure both server and client are running
- Check browser console for errors
- Try refreshing the page

## 📚 Need More Help?

Check out the full [README.md](README.md) for:
- Detailed features
- Project structure
- Configuration options
- API documentation
- Troubleshooting guide

---

**Happy Chatting! 💬**

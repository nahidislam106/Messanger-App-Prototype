#!/bin/bash

# Real-time Messaging App Setup Script
# This script installs all dependencies and sets up the project

echo "🚀 Setting up Real-time Messaging Application..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install root dependencies"
    exit 1
fi
echo ""

# Install server dependencies
echo "📦 Installing server dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install server dependencies"
    exit 1
fi
cd ..
echo ""

# Install client dependencies
echo "📦 Installing client dependencies..."
cd client
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install client dependencies"
    exit 1
fi
cd ..
echo ""

echo "✅ Setup complete!"
echo ""
echo "🎉 You're ready to start the application!"
echo ""
echo "To run the app:"
echo "  npm run dev        # Run both client and server"
echo ""
echo "Or run separately:"
echo "  npm run server     # Start backend (http://localhost:5000)"
echo "  npm run client     # Start frontend (http://localhost:3000)"
echo ""
echo "📖 Check README.md for more information"

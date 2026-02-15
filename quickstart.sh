#!/bin/bash

# =======================================================
# Road Accident Prevention System - Quick Start (Linux/macOS)
# =======================================================

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  🚨 AI Road Accident Prevention System - Quick Start 🚨    ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
    fi
}

# 1. Check Node.js
echo "[1/5] Checking Node.js installation..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    print_status 0 "Node.js found: $NODE_VERSION"
else
    print_status 1 "Node.js not found! Install from https://nodejs.org/"
    exit 1
fi
echo ""

# 2. Install dependencies
echo "[2/5] Installing dependencies..."
npm install
if [ $? -eq 0 ]; then
    print_status 0 "Dependencies installed"
else
    print_status 1 "Failed to install dependencies"
    exit 1
fi
echo ""

# 3. Check MongoDB
echo "[3/5] Checking MongoDB..."
if command -v mongod &> /dev/null; then
    MONGO_VERSION=$(mongod --version | head -n 1)
    print_status 0 "MongoDB found: $MONGO_VERSION"
    echo "🚀 Starting MongoDB service..."
    
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        brew services start mongodb-community 2>/dev/null
    else
        # Linux
        sudo systemctl start mongod 2>/dev/null
    fi
else
    echo -e "${YELLOW}⚠️  MongoDB not found!${NC}"
    echo "   Options:"
    echo "   1. Install: brew install mongodb-community (macOS)"
    echo "   2. Use Docker: docker run -d -p 27017:27017 mongo:latest"
    echo "   3. Use MongoDB Atlas (cloud)"
    echo ""
fi
echo ""

# 4. Display configuration
echo "[4/5] Configuration..."
echo ""
echo -e "${YELLOW}📋 What to do next:${NC}"
echo "   • Check .env file for MongoDB connection"
echo "   • For local MongoDB: mongodb://localhost:27017/road-accident-db"
echo "   • For MongoDB Atlas: Set MONGODB_URI in .env"
echo ""

# 5. Start server
echo "[5/5] Starting server..."
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  ✅ All systems ready! Starting server...                 ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}🌐 Server will be available at: http://localhost:5000${NC}"
echo "📊 Dashboard: http://localhost:5000/"
echo "🔌 API Health: http://localhost:5000/api/health"
echo ""
echo "🚀 Starting in 3 seconds..."
sleep 3
clear

# Start the server
npm start

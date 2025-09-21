#!/bin/bash

# Quick Start Script for Matrimony App
echo "🚀 Starting Matrimony App Setup..."

# Kill any existing Metro processes
echo "📱 Stopping any running Metro processes..."
killall node 2>/dev/null || true

# Clean Metro cache
echo "🧹 Cleaning Metro cache..."
npx react-native start --reset-cache &
METRO_PID=$!

# Wait a moment for Metro to start
sleep 3

# Run iOS app
echo "📱 Starting iOS app..."
npx react-native run-ios

echo "✅ App should be running now!"

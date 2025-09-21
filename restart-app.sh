#!/bin/bash

echo "🔄 Restarting Matrimony App..."

# Kill any existing Metro processes
echo "🛑 Stopping Metro bundler..."
killall node 2>/dev/null || true
killall -9 launchPackager.command 2>/dev/null || true

# Wait a moment
sleep 2

# Start Metro bundler
echo "🚀 Starting Metro bundler..."
npx react-native start --reset-cache &

# Wait for Metro to fully start
echo "⏳ Waiting for Metro to start..."
sleep 5

# Run iOS app
echo "📱 Launching iOS app..."
npx react-native run-ios

echo "✅ App restart complete!"

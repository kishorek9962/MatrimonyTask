#!/bin/bash

echo "🚀 Running Matrimony App on Android..."
echo ""

# Navigate to project directory
cd /Users/kishorekanagaraj/Desktop/ReactNativeProject/matrimonyApp/Matrimony

echo "📱 Step 1: Cleaning Android build..."
cd android
./gradlew clean
cd ..

echo "📱 Step 2: Starting Metro bundler..."
npx react-native start --reset-cache &
METRO_PID=$!

echo "⏳ Waiting for Metro to start..."
sleep 5

echo "📱 Step 3: Running Android app..."
npx react-native run-android

echo "✅ Android app should be running!"
echo ""
echo "🔧 If icons still don't show:"
echo "1. Copy MaterialIcons.ttf from node_modules/react-native-vector-icons/Fonts/"
echo "2. Paste to android/app/src/main/assets/fonts/"
echo "3. Clean and rebuild"

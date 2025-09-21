#!/bin/bash

echo "🔧 Fixing React Native SafeAreaView issues..."

# Install the required dependency
echo "📦 Installing react-native-safe-area-context..."
npm install react-native-safe-area-context@^4.7.4

# For iOS, install pods
if [ -d "ios" ]; then
    echo "🍎 Installing iOS pods..."
    cd ios && pod install && cd ..
fi

echo "✅ Setup complete!"
echo ""
echo "🚀 To run the app:"
echo "  For Android: npm run android"
echo "  For iOS: npm run ios"
echo ""
echo "📋 Changes made:"
echo "  ✅ Replaced React Native Elements Header with custom header"
echo "  ✅ Added react-native-safe-area-context for proper SafeAreaView support"
echo "  ✅ Updated all components to use the new SafeAreaView"
echo "  ✅ Wrapped app with SafeAreaProvider"
echo ""
echo "🔧 This should fix the ViewManagerRegistry error you encountered."

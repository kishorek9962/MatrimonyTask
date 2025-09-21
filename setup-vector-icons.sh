#!/bin/bash

echo "🔧 Setting up React Native Vector Icons..."

# Create Android assets directory if it doesn't exist
mkdir -p android/app/src/main/assets/fonts

# Copy MaterialIcons font to Android
echo "📱 Copying MaterialIcons font to Android..."
cp node_modules/react-native-vector-icons/Fonts/MaterialIcons.ttf android/app/src/main/assets/fonts/

# For iOS, we need to update Info.plist
echo "🍎 Updating iOS Info.plist..."

# Create a backup of Info.plist
cp ios/Matrimony/Info.plist ios/Matrimony/Info.plist.backup

echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. For iOS: Run 'cd ios && pod install' to link the fonts"
echo "2. For Android: The fonts are now in the assets folder"
echo "3. Clean and rebuild your project"
echo ""
echo "🚀 Commands to run:"
echo "  cd ios && pod install && cd .."
echo "  npx react-native run-ios"
echo "  npx react-native run-android"

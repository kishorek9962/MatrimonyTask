# Matrimony App

A modern matrimony application built with React Native, featuring profile browsing, detailed profile views, and intuitive swipe-based interactions.

## Project Information

- **Created**: September 2024
- **React Native Version**: 0.80.0
- **Node.js Version**: >=18
- **Platform**: iOS & Android

## Features

### Profile Browsing
- Swipe through profiles with smooth animations
- Like, reject, or shortlist profiles
- Horizontal image gallery with multiple photos per profile
- Detailed profile information display

### Navigation
- **My Matches**: Browse through available profiles
- **Daily Recommendations**: Swipe-based profile discovery
- **Profile View**: Detailed profile information with image gallery

### User Experience
- Responsive design for both iOS and Android
- Smooth animations and transitions
- Professional UI with React Native Elements
- Safe area handling for modern devices

## Tech Stack

- **React Native** 0.80.0
- **TypeScript** 5.0.4
- **Redux Toolkit** 2.9.0
- **React Navigation** 7.x
- **React Native Elements** 3.4.3
- **React Native Vector Icons** 10.3.0

## Project Structure

```
src/
├── assets/
│   └── profiles.json          # Profile data
├── navigation/
│   └── StackNavigator.tsx     # Navigation configuration
├── screens/
│   ├── MyMatches.tsx          # Main profile browsing
│   ├── DailyRecommendation.tsx # Swipe-based discovery
│   └── ProfileView.tsx        # Detailed profile view
├── services/
│   └── profileService.ts      # Data service
├── store/
│   ├── store.ts              # Redux store
│   ├── profileSlice.ts       # Profile state management
│   └── selectors.ts          # State selectors
└── types/
    └── Profile.ts            # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js (>=18)
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install iOS dependencies (iOS only):
   ```bash
   cd ios && pod install
   ```

### Running the App

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

### Development Scripts

```bash
npm start          # Start Metro bundler
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run lint       # Run ESLint
npm test           # Run tests
```

## Dependencies

### Core Dependencies
- `react-native`: 0.80.0
- `react`: 19.1.0
- `@reduxjs/toolkit`: 2.9.0
- `react-redux`: 9.2.0

### UI & Navigation
- `@react-navigation/native`: 7.1.17
- `@react-navigation/native-stack`: 7.3.26
- `react-native-elements`: 3.4.3
- `react-native-vector-icons`: 10.3.0
- `react-native-safe-area-context`: 5.6.1

### Additional Libraries
- `react-native-deck-swiper`: 2.0.19
- `react-native-linear-gradient`: 2.8.3
- `react-native-toast-message`: 2.1.7

## Troubleshooting

### Common Issues

1. **Metro bundler issues**:
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build issues**:
   ```bash
   cd android && ./gradlew clean && cd .. && npx react-native run-android
   ```

3. **iOS build issues**:
   ```bash
   npx react-native run-ios --reset-cache
   ```

## License

This project is licensed under the MIT License.# MatrimonyTask
# MatrimonyTask

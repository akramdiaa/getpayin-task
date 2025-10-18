# GetPayIn Store - React Native Coding Challenge

A 3-screen store app built according to GetPayIn's challenge requirements.

## What I Built

**3 Screens (as required):**

1. Login Screen - DummyJSON auth + biometric login option
2. All Products Screen - Infinite scroll list with superadmin delete
3. Category Screen - Smartphones category with same features

**All Requirements Completed:**

- ✅ DummyJSON authentication with token storage
- ✅ Auto-lock after 10 seconds + background lock
- ✅ Biometric unlock with password fallback
- ✅ React Query + MMKV cache for offline support
- ✅ Superadmin delete functionality
- ✅ Offline indicators and toast notifications

## Setup & Run

**Prerequisites:**

- Node.js 20 or newer (`nvm use 20` recommended)
- Android Studio with SDK Platform 36, Build Tools 36.0.0, and NDK 27.1.12297006 (React Native 0.82 requires full C++20 support)
- Xcode + CocoaPods (`sudo gem install cocoapods`) for iOS builds

```bash
# install JS deps
npm install

# (optional) install Pods for iOS
cd ios && pod install && cd ..

# start Metro bundler
npm start

# in another terminal, launch the Android app
npm run android

# or run the iOS simulator
npm run ios
```

**Test Login:**

- Username: `emilys`
- Password: `emilyspass`

## Configuration

- **Chosen Category:** `smartphones`
- **Superadmin User:** `emilys`
- **Auto-lock Timeout:** 10 seconds

## Tech Stack

**Required:** React Native, TypeScript, React Navigation, Redux Toolkit, React Query, MMKV

**Added Libraries:**

- `nativewind` - For styling and dark/light theme system
- `react-native-biometrics` - Biometric authentication
- `@shopify/flash-list` - Performance for long lists
- `react-native-toast-message` - User notifications
- `@react-native-community/netinfo` - Offline detection
- `lucide-react-native` + `react-native-svg` - Lightweight vector icons across the app

## Extra Features Added

- ✅ Dark/Light theme toggle with persistence
- ✅ Infinite scroll pagination
- ✅ Product details modal
- ✅ Network status toasts
- ✅ Modern UI with Tailwind CSS

## Trade-offs

**What I didn't implement:**

- Automated tests (focused on core functionality)

**What I would add with more time:**

- Unit tests with Jest + React Native Testing Library
- More comprehensive error handling
- Search and filtering
- Product favorites

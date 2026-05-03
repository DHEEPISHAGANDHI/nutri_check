# Nutrition Mobile App - Complete Setup Guide

## Prerequisites Installation (Step-by-Step)

### Step 1: Install Node.js
1. Go to https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the prompts
4. **Important**: Check the box "Add to PATH" during installation
5. Restart your computer after installation
6. Verify installation by opening PowerShell/CMD and typing:
   ```
   node --version
   npm --version
   ```
   You should see version numbers (e.g., v18.17.0)

### Step 2: Install Visual Studio Code (if not already installed)
1. Download from https://code.visualstudio.com/
2. Install and open it
3. Install these extensions:
   - **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
   - **Prettier - Code formatter** (esbenp.prettier-vscode)

### Step 3: Install Expo CLI
After Node.js is installed, open PowerShell and run:
```
npm install -g expo-cli
```

### Step 4: Install Android/iOS Development Tools (Optional)
For running on physical devices:
- **Android**: Download Android Studio from https://developer.android.com/studio
- **iOS** (Mac only): Xcode from App Store

---

## Project Setup & Running

### Option A: Using Expo Go (Easiest - No Installation Required)

1. **Install Expo Go app** on your phone:
   - iOS: Search "Expo Go" on App Store
   - Android: Search "Expo Go" on Google Play Store

2. **Start the development server**:
   ```
   cd c:\nutri_new
   npm start
   ```

3. **Scan the QR code** that appears in the terminal with your phone camera
   - iOS: Will open in Expo Go automatically
   - Android: Open Expo Go app, tap "Scan QR Code"

4. **Your app will load on your phone!** Make changes in VS Code and they'll auto-reload.

---

### Option B: Using Android Emulator (Recommended for Desktop Testing)

1. **Install Android Studio** (see Step 3 above)

2. **Start the emulator**:
   - Open Android Studio → Click "Virtual Device Manager"
   - Select a device and click Play
   - Wait for emulator to fully load

3. **Start the app**:
   ```
   cd c:\nutri_new
   npm start
   ```

4. **Press `a` in the terminal** to open in Android emulator

---

### Option C: Using iOS Simulator (Mac Only)

```
cd c:\nutri_new
npm start
```
Then press `i` to open in iOS Simulator.

---

## Troubleshooting

### "npm: command not found"
- Node.js isn't in your PATH
- **Solution**: Restart your computer after installing Node.js

### "expo: command not found"
- Expo CLI not installed
- **Solution**: Run `npm install -g expo-cli`

### "Cannot find module 'react'"
- Dependencies not installed
- **Solution**: Run `npm install` in the project directory

### "QR code not scanning"
- Make sure you're on the same WiFi network
- Use `npm start -- --tunnel` for internet connection

### Port 8081 already in use
- Another app is using the port
- **Solution**: Run `npm start -- --port 8083` (or another port)

---

## Available npm Commands

```bash
npm start           # Start the development server
npm run android     # Run on Android emulator
npm run ios         # Run on iOS simulator (Mac only)
npm run build       # Build for production
npm test            # Run tests
npm run lint        # Check code quality
```

---

## File Structure Explanation

```
nutricion/
├── app/                      # Main app code
│   ├── screens/              # Screen components
│   ├── navigation/           # Navigation setup
│   ├── components/           # Reusable components
│   ├── services/             # API & Firebase services
│   ├── context/              # Global state management
│   ├── utils/                # Helper functions
│   └── assets/               # Images, fonts, etc.
├── App.js                    # Main app entry point
├── app.json                  # Expo configuration
├── package.json              # Dependencies
└── .env                      # API keys (don't commit!)
```

---

## Next Steps After Setup

1. Update `.env` file with your Firebase credentials
2. Create accounts for Firebase to use authentication
3. Test the login screen on your device
4. Build new features one by one

Good luck! You've got this! 🚀

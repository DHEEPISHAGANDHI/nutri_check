# Nutricion - Nutrition Mobile App

A React Native mobile application for tracking nutrition, analyzing meals from photos, and providing personalized health advice through an AI chatbot.

## Features

✨ **Core Features:**
- 🔐 User Authentication (Sign up/Login)
- 👤 Comprehensive Health Profile Setup
- 📸 Food Image Recognition & Analysis
- 🥗 Meal Tracking & History
- 🤖 AI-Powered Nutrition Chatbot
- 📊 Nutrition Statistics Dashboard
- ⚙️ Profile Management

🌟 **Unique Features:**
- Real-time macro nutrient analysis with visual breakdown
- BMI calculation and categorization
- Personalized health tips
- Quick meal analysis with confidence scoring
- Beautiful UI with intuitive navigation
- Complete form validation

## Tech Stack

- **Framework:** React Native with Expo
- **Navigation:** React Navigation (Bottom Tabs + Stack)
- **State Management:** React Context API
- **Database:** Firebase Firestore
- **Authentication:** Firebase Auth
- **Form Validation:** Formik + Yup
- **Image Processing:** Expo Image Picker & Camera
- **APIs:**
  - Clarifai for Food Recognition
  - Edamam for Nutrition Data
  - OpenAI for Chatbot
- **Styling:** React Native StyleSheet

## Project Structure

```
nutricion/
├── app/
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.js
│   │   │   └── SignUpScreen.js
│   │   ├── home/
│   │   │   └── HomeScreen.js
│   │   ├── health/
│   │   │   ├── HealthProfileScreen.js
│   │   │   └── EditHealthProfileScreen.js
│   │   ├── meals/
│   │   │   ├── MealAnalysisScreen.js
│   │   │   └── MealHistoryScreen.js
│   │   ├── chatbot/
│   │   │   └── ChatbotScreen.js
│   │   └── profile/
│   │       └── ProfileScreen.js
│   ├── navigation/
│   │   └── RootNavigator.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── nutritionService.js
│   │   └── chatbotService.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── utils/
│   └── assets/
├── App.js
├── app.json
├── package.json
├── .env
└── SETUP_GUIDE.md
```

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (optional but recommended)

### Required API Keys

1. **Firebase** (Authentication & Database)
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Firestore Database
   - Enable Authentication (Email/Password)
   - Copy credentials to `.env`

2. **Edamam** (Nutrition Data)
   - Sign up at [Edamam](https://www.edamam.com/)
   - Get API ID and Key
   - Add to `.env`

3. **Clarifai** (Food Recognition)
   - Sign up at [Clarifai](https://www.clarifai.com/)
   - Create app and get Personal Access Token
   - Add to `.env`

4. **OpenAI** (Chatbot)
   - Sign up at [OpenAI](https://openai.com/api/)
   - Get API key
   - Add to `.env`

## Installation & Setup

### Step 1: Clone/Setup Project

```bash
cd c:\nutri_new
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all packages listed in `package.json`.

### Step 3: Configure API Keys

1. Open `.env` file
2. Replace all `YOUR_*` placeholders with actual API keys
3. Save the file

### Step 4: Update Firebase Configuration

Edit `app/services/authService.js` and replace the `firebaseConfig`:

```javascript
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};
```

## Running the App

### Option 1: Using Expo Go (Easiest)

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **Scan the QR code:**
   - iOS: Open Camera app and scan → Opens in Expo Go
   - Android: Open Expo Go app → Tap "Scan QR Code"

3. **Your app will load on your phone!**

### Option 2: Using Android Emulator

1. **Install Android Studio** and create an AVD (Android Virtual Device)

2. **Start the emulator** from Android Studio

3. **Run the app:**
   ```bash
   npm start
   ```

4. **Press `a`** to open in Android emulator

### Option 3: Using iOS Simulator (Mac Only)

```bash
npm start
```

Then press `i` to open in iOS Simulator.

## Available Commands

```bash
npm start              # Start development server
npm run android        # Run on Android emulator
npm run ios           # Run on iOS simulator
npm run build         # Build for production
npm test              # Run tests
npm run lint          # Check code quality
```

## Usage Guide

### 1. Sign Up
- Open app and tap "Sign Up"
- Enter name, email, and password
- Create account

### 2. Complete Health Profile
- Fill in your age, height, weight
- Select your dietary goal and activity level
- Add any dietary restrictions or health issues
- Save profile

### 3. Analyze Meals
- Go to "Meals" tab
- Take a photo or upload from gallery
- Tap "Analyze Meal"
- View nutrition details
- Save to history

### 4. Use Chatbot
- Go to "Assistant" tab
- Ask health or nutrition questions
- Use quick action buttons for common questions
- Get instant AI-powered responses

### 5. View Profile
- Go to "Profile" tab
- View your health information
- Tap edit icon to update health profile
- View meal history statistics

## Troubleshooting

### "npm not found"
- Node.js not installed correctly
- Restart your computer
- Verify: `node --version` and `npm --version`

### "Can't find module 'react'"
- Dependencies not installed
- Run: `npm install`

### "QR code won't scan"
- Same WiFi network required
- Try: `npm start -- --tunnel`

### "Firebase not configured"
- Check .env file has correct credentials
- Verify Firebase project is active
- Enable Firestore in Firebase Console

### "API key not working"
- Verify key is active in respective service
- Check API quota limits
- Ensure service is enabled

## Development Tips

### Hot Reload
- Save a file and app auto-reloads
- Use `r` to manually reload
- Press `m` for menu

### Debugging
- Use `npm start` logs to debug
- Install React Native Debugger for advanced debugging
- Console.log works in terminal

### Common Issues
- **Port in use**: `npm start -- --port 8083`
- **Cache issues**: Delete `node_modules` and run `npm install`
- **Image loading slow**: Check internet connection and API quota

## Security Notes

- ⚠️ Never commit `.env` file with real keys
- Use environment variables for sensitive data
- Enable Firebase security rules for Firestore
- Rate limit API calls if needed

## Future Enhancements

- 📱 Push notifications for meal reminders
- 📈 Advanced nutrition charts and insights
- 🎯 Custom diet plans
- 👥 Social sharing features
- 💾 Offline mode
- 🌍 Multi-language support

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check SETUP_GUIDE.md
2. Review Firebase Console logs
3. Check API provider status pages
4. Verify API keys and permissions

## API Documentation

- [Firebase Docs](https://firebase.google.com/docs)
- [Edamam API](https://developer.edamam.com/)
- [Clarifai Docs](https://docs.clarifai.com/)
- [OpenAI API](https://platform.openai.com/docs)
- [React Navigation](https://reactnavigation.org/)

---

**Happy Coding! 🚀**

Made with ❤️ for health-conscious developers

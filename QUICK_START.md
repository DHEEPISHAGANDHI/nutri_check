# Nutricion Mobile App - Complete Setup

Your nutrition mobile app is fully scaffolded! Here's what's been created:

## ✅ Project Structure

```
nutricion/
├── app/
│   ├── screens/              # All UI screens
│   │   ├── auth/            # Login & SignUp
│   │   ├── home/            # Home screen
│   │   ├── health/          # Health profile
│   │   ├── meals/           # Meal analysis & history
│   │   ├── chatbot/         # AI chatbot
│   │   └── profile/         # User profile
│   ├── services/            # API integrations
│   │   ├── authService.js   # Firebase auth & DB
│   │   ├── nutritionService.js # Meal analysis
│   │   └── chatbotService.js   # AI chatbot
│   ├── navigation/          # Navigation setup
│   ├── context/             # Global state (Auth)
│   ├── utils/               # Helper functions
│   └── assets/              # Images, fonts
├── App.js                   # Entry point
├── app.json                 # Expo configuration
├── package.json             # Dependencies
├── .env                     # Environment variables
├── .gitignore              # Git ignore rules
├── README.md               # User guide
├── SETUP_GUIDE.md          # Installation guide
└── DEVELOPER_GUIDE.md      # Developer reference
```

## 🚀 Quick Start (Copy & Paste)

### Step 1: Install Node.js
- Download from https://nodejs.org/ (LTS version)
- Install and restart your computer
- Verify: Open PowerShell and type `node --version`

### Step 2: Navigate to Project
```powershell
cd c:\nutri_new
```

### Step 3: Install Dependencies
```powershell
npm install
```

### Step 4: Configure API Keys
1. Open `.env` file in VS Code
2. Get API keys from:
   - **Firebase**: https://console.firebase.google.com/
   - **Edamam**: https://www.edamam.com/
   - **Clarifai**: https://www.clarifai.com/
   - **OpenAI**: https://openai.com/api/
3. Paste keys in `.env`

### Step 5: Start Development Server
```powershell
npm start
```

### Step 6: Run on Your Phone
- **Option A (Easiest)**: 
  - Install "Expo Go" app from App Store or Google Play
  - Scan QR code shown in terminal
  
- **Option B (Emulator)**:
  - Install Android Studio
  - Create virtual device
  - Press `a` in terminal

## ✨ Features Included

✅ **Authentication**
- Sign up / Login with email
- Secure password validation
- Auto-login on app restart

✅ **Health Profile**
- Collect personal health data
- BMI calculation
- Edit profile anytime

✅ **Meal Analysis**
- Take photo or upload from gallery
- AI-powered food recognition (Clarifai)
- Nutrition data from Edamam API
- Macro breakdown visualization
- Save meals to history

✅ **Meal Tracking**
- View meal history (7 days)
- Statistics dashboard
- Nutrition trends

✅ **AI Chatbot**
- Ask health & nutrition questions
- OpenAI powered responses
- Quick action buttons
- Context-aware conversations

✅ **User Profile**
- View health information
- Update health profile
- Account settings
- Logout functionality

## 📱 App Navigation

```
Login/SignUp
    ↓
Health Profile (first time)
    ↓
Bottom Tab Navigation:
├── Home         → Dashboard with quick actions
├── Meals        → Analyze meals & view history
├── Assistant    → AI chatbot
└── Profile      → View & edit profile
```

## 🔧 Technology Stack

- **React Native** - Mobile framework
- **Expo** - Development platform (easiest)
- **Firebase** - Backend (auth & database)
- **Firestore** - Cloud database
- **React Navigation** - Screen navigation
- **Formik + Yup** - Form validation
- **Axios** - HTTP requests
- **OpenAI API** - Chatbot
- **Clarifai** - Food recognition
- **Edamam** - Nutrition data

## 🎨 UI Components Used

- React Native core components
- Expo vector icons (Ionicons)
- Custom styled components
- Form inputs with validation
- Image picker & camera
- Bottom tab navigation
- Stack navigation

## 📚 Documentation Files

1. **README.md** - Complete user guide
2. **SETUP_GUIDE.md** - Step-by-step installation
3. **DEVELOPER_GUIDE.md** - Code architecture & tips
4. **.env** - Template for API keys

## ⚠️ Important: API Keys Required

The app won't work fully without these API credentials:

### Required APIs:
1. **Firebase** (Required)
   - For authentication & database
   - Free tier available
   - Setup: Console > Create project > Enable Auth & Firestore

2. **Edamam** (Required for nutrition)
   - For food nutrition database
   - Free tier: 50 requests/day
   - Apply: developer.edamam.com

3. **Clarifai** (Required for food recognition)
   - For AI image food detection
   - Free tier available
   - Apply: clarifai.com

4. **OpenAI** (Required for chatbot)
   - For AI health assistant
   - Paid tier ($5+ credits needed)
   - Apply: platform.openai.com

## 🐛 Troubleshooting

### "npm: command not found"
→ Node.js not installed. Download & install from nodejs.org

### "Firebase not working"
→ Check .env has correct credentials from Firebase Console

### "Cannot find module"
→ Run `npm install` again

### "QR code won't scan"
→ Make sure phone & computer are on same WiFi

### "API errors in chatbot"
→ Check OpenAI key is valid and has credits

## 🎯 Next Steps

1. ✅ Install Node.js
2. ✅ Get API keys from providers
3. ✅ Update .env file
4. ✅ Run `npm install`
5. ✅ Run `npm start`
6. ✅ Test on phone/emulator
7. ✅ Customize styling
8. ✅ Add your features

## 📖 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Setup Guide](https://firebase.google.com/docs/build)
- [Formik Validation](https://formik.org/docs/overview)
- [React Navigation](https://reactnavigation.org/docs/getting-started)

## 💡 Tips for Success

1. **Start simple**: Test each feature individually
2. **Use console.log**: Debug by logging values
3. **Check Firebase Rules**: Make sure data can be read/written
4. **Test API keys**: Verify each key works before proceeding
5. **Keep .env secure**: Never commit to git!

## 🚀 To Deploy Later

- Android: Upload to Google Play Store
- iOS: Upload to Apple App Store
- Expo: EAS Build service (automatic builds)

## 📞 Support

Having issues? Check these files:
- **Installation**: SETUP_GUIDE.md
- **Code Structure**: DEVELOPER_GUIDE.md
- **How to Use**: README.md

---

**You're all set! Start building your nutrition app! 🎉**

Questions? Review the documentation files or check the service code comments.

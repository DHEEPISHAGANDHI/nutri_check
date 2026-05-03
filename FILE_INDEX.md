# 📄 Complete File Index - Nutricion App

## Project Root Files

| File | Purpose | Size |
|------|---------|------|
| `App.js` | Main app entry point, auth state management | 150 lines |
| `app.json` | Expo configuration, app metadata | 50 lines |
| `package.json` | Dependencies, scripts | 80 lines |
| `.babelrc` | Babel transpilation config | 5 lines |
| `.env` | API keys template (CONFIGURE BEFORE RUNNING) | 15 lines |
| `.gitignore` | Git ignore rules | 40 lines |

## Documentation Files

| File | Content | Audience |
|------|---------|----------|
| `QUICK_START.md` | Overview & 5-minute setup | Everyone |
| `SETUP_GUIDE.md` | Step-by-step installation & troubleshooting | Beginners |
| `README.md` | Full user guide & features | Users & Devs |
| `DEVELOPER_GUIDE.md` | Code architecture & development tips | Developers |
| `SCREENS_REFERENCE.md` | Detailed documentation of all 10 screens | Developers |
| `PROJECT_SUMMARY.md` | Complete project overview | Everyone |
| `FILE_INDEX.md` | This file - complete file listing | Reference |

## App Screens (10 screens, 1000+ LOC)

### Authentication Screens (`app/screens/auth/`)
```
LoginScreen.js (150 lines)
├── Email input with validation
├── Password input (min 6 chars)
├── Login button
├── Loading state
├── Error handling
└── Sign up redirect

SignUpScreen.js (180 lines)
├── Name input validation
├── Email input validation
├── Password input (min 6 chars)
├── Confirm password validation
├── Create account button
├── Loading state
└── Login redirect
```

### Home Screen (`app/screens/home/`)
```
HomeScreen.js (200 lines)
├── Welcome section
├── Quick stats (weight, BMI, goal)
├── Action cards
│   ├── Analyze Meal
│   ├── Ask NutriBot
│   ├── Meal History
│   └── My Profile
├── Daily health tip
├── Logout button
└── Profile loading
```

### Health Profile Screens (`app/screens/health/`)
```
HealthProfileScreen.js (300 lines)
├── Age input (10-120)
├── Height input (50-300 cm)
├── Weight input (20-500 kg)
├── Gender picker
├── Activity level picker
├── Dietary goal picker
├── Restrictions input
├── Health issues input
├── Form validation
├── BMI calculation
└── Save to Firebase

EditHealthProfileScreen.js (300 lines)
├── Pre-filled form data
├── All fields from HealthProfileScreen
├── Update button (not Save)
├── Load existing data
└── BMI recalculation
```

### Meal Screens (`app/screens/meals/`)
```
MealAnalysisScreen.js (400 lines)
├── Image selection
│   ├── Gallery upload
│   ├── Camera capture
│   └── Image preview
├── Food recognition (Clarifai API)
├── Nutrition analysis (Edamam API)
├── Display results
│   ├── Recognized foods
│   ├── Calories
│   ├── Macronutrients
│   ├── Macro ratio chart
│   └── Vitamins & minerals
├── Save meal button
└── Error handling

MealHistoryScreen.js (300 lines)
├── 7-day summary
│   ├── Total calories
│   ├── Avg calories per meal
│   ├── Total protein/carbs/fat
├── Meal list
│   ├── Meal image
│   ├── Date & time
│   ├── Foods consumed
│   └── Nutrition breakdown
├── Empty state
└── Data from Firebase
```

### Chatbot Screen (`app/screens/chatbot/`)
```
ChatbotScreen.js (250 lines)
├── Message list
│   ├── User messages (blue)
│   ├── Bot messages (white)
│   ├── Avatars
│   └── Timestamps
├── Input area
│   ├── Text input
│   ├── Send button
│   └── Loading indicator
├── Quick action buttons
│   ├── Weight Loss
│   ├── Protein
│   └── Meal Ideas
├── Conversation history
└── OpenAI integration
```

### Profile Screens (`app/screens/profile/`)
```
ProfileScreen.js (350 lines)
├── Profile header
│   ├── Avatar
│   ├── User name
│   └── Email
├── Health information
│   ├── Age, height, weight, BMI
│   ├── BMI category
│   ├── Gender, activity, goal
│   ├── Restrictions & health issues
│   └── Edit button
├── Account settings
│   ├── Notifications
│   ├── Privacy & Security
│   ├── Terms & Conditions
│   └── Help & Support
├── Logout button
└── App version

EditHealthProfileScreen.js
└── Same as HealthProfileScreen
```

## Services Layer (800+ LOC)

### Authentication Service (`app/services/authService.js`)
```
Exports: { authService, auth, db }

Methods:
├── signUp(email, password, name)
│   └── Creates Firebase user + Firestore document
├── signIn(email, password)
│   └── Authenticates user + saves token
├── signOut()
│   └── Logs out user + clears token
├── getCurrentUser()
│   └── Retrieves stored user token
├── getUserProfile(uid)
│   └── Fetches user from Firestore
├── updateUserProfile(uid, data)
│   └── Updates user document
├── setHealthProfile(uid, healthData)
│   └── Creates/updates health profile
└── getHealthProfile(uid)
    └── Fetches health profile

Firebase Collections:
├── users/{uid}
│   ├── uid, name, email
│   ├── createdAt, healthProfileCompleted
│   └── profilePictureUrl
└── health_profiles/{uid}
    ├── age, height, weight, bmi
    ├── gender, activityLevel, dietaryGoal
    ├── restrictions, healthIssues
    └── completedAt, updatedAt
```

### Nutrition Service (`app/services/nutritionService.js`)
```
Exports: { nutritionService }

Methods:
├── recognizeFoodFromImage(imageUrl)
│   └── Uses Clarifai API to identify foods
├── getNutritionInfo(foodQuery)
│   └── Uses Edamam API to get nutrition data
├── analyzeMeal(foodItems)
│   ├── Loops through foods
│   ├── Calculates totals
│   ├── Computes macro ratios
│   └── Returns complete analysis
├── saveMealAnalysis(uid, mealData)
│   └── Stores meal in Firestore
└── getMealHistory(uid, days=7)
    └── Fetches meals from last N days

Firebase Collections:
└── users/{uid}/meals/{mealId}
    ├── foodItems[], totalNutrients{}
    ├── macroRatio{}, imageUrl
    └── createdAt
```

### Chatbot Service (`app/services/chatbotService.js`)
```
Exports: { chatbotService }

Methods:
├── sendMessage(message, conversationHistory)
│   └── Sends to OpenAI API + returns response
├── getMealRecommendations(goal, preferences, restrictions)
│   └── Gets AI-generated meal suggestions
├── getHealthTips(userHealthProfile)
│   └── Gets personalized health recommendations
└── getQuickAnswer(question)
    └── Gets quick AI response

System Prompt: "You are NutriBot, a nutrition assistant..."

Uses: OpenAI GPT-3.5-turbo API
```

### Services Index (`app/services/index.js`)
```
Convenient imports:
export { authService }
export { nutritionService }
export { chatbotService }
```

## Navigation (`app/navigation/`)

### Root Navigator (`RootNavigator.js`)
```
RootNavigator(200 lines)
├── Checks if user is logged in
├── Shows AuthNavigator (if not logged in)
│   ├── Login Stack
│   │   ├── LoginScreen
│   │   └── SignUpScreen
│   └── Health Profile (first time)
└── Shows AppNavigator (if logged in)
    ├── Home Tab (HomeNavigator)
    │   └── HomeScreen
    ├── Meals Tab (MealNavigator)
    │   ├── MealAnalysisScreen
    │   └── MealHistoryScreen
    ├── Chat Tab (ChatNavigator)
    │   └── ChatbotScreen
    └── Profile Tab (ProfileNavigator)
        ├── ProfileScreen
        └── EditHealthProfileScreen
```

## Context & State Management (`app/context/`)

### Auth Context (`AuthContext.js`)
```
Exports: { AuthContext }

Context Values:
├── user (current user ID or null)
├── signIn(email, password)
├── signUp(email, password, name)
└── signOut()
```

## Utilities (`app/utils/`)

### Validators (`validators.js`)
```
Exports: { validators }

Functions:
├── isValidEmail(email)
├── isValidPassword(password)
├── isValidName(name)
├── calculateBMI(weight, height)
├── getBMICategory(bmi)
├── calculateDailyCalories(...)
├── getMacroRecommendations(...)
├── formatNumber(num)
├── formatDate(date)
├── validateHealthProfile(data)
└── getHealthStatusMessage(...)
```

## Assets (`app/assets/`)
```
Currently empty (ready for images/icons)

To add:
├── icon.png (app icon)
├── splash.png (splash screen)
├── adaptive-icon.png (Android adaptive)
└── favicon.png (web)
```

## Configuration Files

### Babel Config (`.babelrc`)
```json
{
  "presets": ["babel-preset-expo"]
}
```

### Expo Config (`app.json`)
```
- App name: Nutricion
- Slug: nutricion
- Version: 1.0.0
- Orientation: portrait
- Icons & splash screens config
- Permissions for camera & image picker
- Platform-specific configs (iOS/Android)
```

### Package.json Scripts
```
npm start              # Start Expo dev server
npm run android        # Run on Android emulator
npm run ios           # Run on iOS simulator
npm run build         # Build for production
npm test              # Run tests
npm run lint          # Lint code
```

### Environment Variables (`.env`)
```
Required keys:
├── FIREBASE_API_KEY
├── FIREBASE_AUTH_DOMAIN
├── FIREBASE_PROJECT_ID
├── FIREBASE_STORAGE_BUCKET
├── FIREBASE_MESSAGING_SENDER_ID
├── FIREBASE_APP_ID
├── EDAMAM_API_ID
├── EDAMAM_API_KEY
├── CLARIFAI_PAT
├── CLARIFAI_USER_ID
├── CLARIFAI_APP_ID
└── OPENAI_API_KEY
```

---

## File Statistics

| Category | Count | Lines |
|----------|-------|-------|
| **Documentation** | 7 files | 3,500+ |
| **Screens** | 10 files | 1,000+ |
| **Services** | 4 files | 800+ |
| **Navigation** | 1 file | 200 |
| **Context** | 1 file | 10 |
| **Utilities** | 1 file | 250 |
| **Config** | 6 files | 150 |
| **TOTAL** | 30+ files | 7,000+ |

---

## How to Find What You Need

**Want to...** | **Look in...**
---|---
Install app | SETUP_GUIDE.md
Understand the app | QUICK_START.md
Use the app | README.md
Understand code | DEVELOPER_GUIDE.md
Learn about screens | SCREENS_REFERENCE.md
Modify login | app/screens/auth/LoginScreen.js
Analyze meals | app/screens/meals/MealAnalysisScreen.js
Use chatbot | app/screens/chatbot/ChatbotScreen.js
Add API functionality | app/services/
Add a screen | app/screens/{module}/
Change validation | app/utils/validators.js
Configure Firebase | .env + app/services/authService.js
Configure Expo | app.json
Configure Babel | .babelrc
Set dependencies | package.json

---

## File Dependencies Graph

```
App.js
├── AuthContext
├── RootNavigator
│   ├── AuthNavigator
│   │   ├── LoginScreen
│   │   │   └── authService
│   │   └── SignUpScreen
│   │       └── authService
│   └── AppNavigator
│       ├── HomeNavigator
│       │   └── HomeScreen
│       │       ├── authService
│       │       └── AuthContext
│       ├── MealNavigator
│       │   ├── MealAnalysisScreen
│       │   │   ├── nutritionService
│       │   │   └── AuthContext
│       │   └── MealHistoryScreen
│       │       ├── nutritionService
│       │       └── AuthContext
│       ├── ChatNavigator
│       │   └── ChatbotScreen
│       │       └── chatbotService
│       └── ProfileNavigator
│           ├── ProfileScreen
│           │   ├── authService
│           │   └── AuthContext
│           └── EditHealthProfileScreen
│               ├── authService
│               └── validators
```

---

## Quick Reference

**To run the app:**
```bash
npm install
npm start
```

**To configure APIs:**
Edit `.env` file

**To modify a screen:**
Edit `app/screens/{module}/ScreenName.js`

**To add API functionality:**
Edit `app/services/serviceName.js`

**To understand flow:**
Read `DEVELOPER_GUIDE.md`

**For troubleshooting:**
Read `SETUP_GUIDE.md`

---

**All files are ready to use! No additional files needed to start development.** ✅

For questions, refer to the appropriate documentation file listed above.

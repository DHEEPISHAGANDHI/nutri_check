# Developer Guide - Nutricion App

## Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Configure .env with API keys

# 3. Start development server
npm start

# 4. Scan QR code or press 'a' for Android/Emulator
```

---

## Architecture Overview

### App Flow
```
┌─────────────────────────────────────────────────┐
│              App.js (Entry Point)               │
│         Authentication State Manager            │
└──────────────────┬──────────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
   ┌────▼─────┐          ┌───▼────┐
   │Auth Stack│          │App Stack│
   └──────────┘          └────┬────┘
        │                     │
   ┌────┴─────────────┐   ┌───┴──────────────────┐
   │                  │   │                      │
┌──▼────┐       ┌────▼──┐ │   ┌──────────────┐  │
│Login  │       │SignUp│ │   │ BottomTabs   │  │
└───────┘       └──────┘ │   │ Navigation   │  │
                   │     │   └──────────────┘  │
                   │     │          │          │
                   │     │    ┌─────┴──────────┴──────────────┐
                   │     │    │    │    │    │    │          │
                   │     │  ┌─▼──┬─▼──┬─▼──┬─▼──┬─▼──┐       │
                   │     │  │Home│Meal│Chat│Prof│Hlth│       │
                   │     │  └────┴────┴────┴────┴────┘       │
                   │     └─────────────────────────────────────┘
                   │
              Health Profile
              (First Time Only)
```

### State Management

The app uses **React Context API** for global state management:

```
AuthContext
├── user (currently logged-in user ID)
├── signIn()
├── signUp()
└── signOut()
```

### Data Flow

```
Screens
   │
   └─► Services (API calls)
        │
        ├─► Firebase Auth (authService)
        ├─► Firebase Firestore (authService)
        ├─► Clarifai + Edamam (nutritionService)
        └─► OpenAI (chatbotService)
```

---

## Services Layer

### authService.js

Handles all authentication and user data:

```javascript
import { authService } from './app/services';

// Sign up
const user = await authService.signUp(email, password, name);

// Sign in
const user = await authService.signIn(email, password);

// Sign out
await authService.signOut();

// Get user profile
const profile = await authService.getUserProfile(uid);

// Update user profile
await authService.updateUserProfile(uid, { name: 'John' });

// Health profile
await authService.setHealthProfile(uid, healthData);
const health = await authService.getHealthProfile(uid);
```

**Firebase Collections:**
```
users/{uid}
├── uid
├── name
├── email
├── createdAt
├── healthProfileCompleted
└── profilePictureUrl

health_profiles/{uid}
├── age
├── height
├── weight
├── bmi
├── gender
├── activityLevel
├── dietaryGoal
├── restrictions
├── healthIssues
├── completedAt
└── updatedAt

users/{uid}/meals/{mealId}
├── foodItems[]
├── totalNutrients
├── macroRatio
├── imageUrl
└── createdAt
```

### nutritionService.js

Handles meal analysis and nutrition tracking:

```javascript
import { nutritionService } from './app/services';

// Recognize foods from image
const foods = await nutritionService.recognizeFoodFromImage(imageUrl);
// Returns: ['pizza', 'salad', 'water']

// Analyze meal (get nutrition)
const nutrition = await nutritionService.analyzeMeal(foods);
// Returns: { totalNutrients, macroRatio, foodItems }

// Save meal
await nutritionService.saveMealAnalysis(uid, mealData);

// Get meal history (last 7 days)
const meals = await nutritionService.getMealHistory(uid, 7);
```

### chatbotService.js

AI-powered chatbot for health queries:

```javascript
import { chatbotService } from './app/services';

// Send message
const response = await chatbotService.sendMessage(
  'How much water should I drink?',
  conversationHistory
);

// Get meal recommendations
const meals = await chatbotService.getMealRecommendations(
  'weightLoss',
  'vegetarian',
  'no nuts'
);

// Get health tips
const tips = await chatbotService.getHealthTips(userHealthProfile);
```

---

## Screen Structure

Each screen follows this pattern:

```javascript
import React, { useState, useEffect } from 'react';
import { View, Text, ... } from 'react-native';
import { AuthContext } from '../../context/AuthContext';

const ScreenName = ({ navigation, route }) => {
  const { user } = React.useContext(AuthContext);
  const [state, setState] = useState(initialValue);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Fetch data
  };

  const handleAction = async () => {
    // Handle user action
  };

  return (
    <View style={styles.container}>
      {/* UI Components */}
    </View>
  );
};

const styles = StyleSheet.create({
  // Styles...
});

export default ScreenName;
```

---

## Navigation Structure

```javascript
// RootNavigator.js determines which navigator to show based on auth state

if (user == null) {
  // Show Auth Navigator (Login/SignUp)
} else {
  // Show App Navigator (BottomTabs with 4 stacks)
}
```

Navigation hierarchy:
```
RootNavigator
├── AuthNavigator (if not authenticated)
│   ├── LoginScreen
│   └── SignUpScreen
│
└── AppNavigator (if authenticated)
    ├── Home Tab (HomeNavigator)
    │   └── HomeScreen
    │
    ├── Meals Tab (MealNavigator)
    │   ├── MealAnalysisScreen
    │   └── MealHistoryScreen
    │
    ├── Chat Tab (ChatNavigator)
    │   └── ChatbotScreen
    │
    └── Profile Tab (ProfileNavigator)
        ├── ProfileScreen
        └── EditHealthProfileScreen
```

---

## Form Validation

Using **Formik + Yup**:

```javascript
import { Formik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email')
    .required('Required'),
  password: Yup.string()
    .min(6, 'Min 6 characters')
    .required('Required'),
});

<Formik
  initialValues={{ email: '', password: '' }}
  validationSchema={validationSchema}
  onSubmit={handleSubmit}
>
  {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
    // Form UI
  )}
</Formik>
```

---

## Styling Guide

Color Scheme:
```javascript
const colors = {
  primary: '#FF6B6B',      // Red
  secondary: '#4ECDC4',    // Teal
  tertiary: '#95E1D3',     // Light Teal
  accent: '#F38181',       // Pink
  warning: '#FFD89B',      // Yellow
  text: '#333',
  textLight: '#999',
  border: '#ddd',
  background: '#f5f5f5',
};
```

Common layout patterns:
```javascript
// Card style
const cardStyle = {
  backgroundColor: '#fff',
  padding: 15,
  borderRadius: 12,
  elevation: 2, // Android shadow
};

// Button style
const buttonStyle = {
  backgroundColor: colors.primary,
  paddingVertical: 14,
  borderRadius: 8,
  alignItems: 'center',
};

// Input style
const inputStyle = {
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 8,
  paddingHorizontal: 15,
  paddingVertical: 12,
  backgroundColor: '#f9f9f9',
};
```

---

## Common Tasks

### Add a New Screen

1. **Create file** in `app/screens/{module}/ScreenName.js`
2. **Import in navigator**: `RootNavigator.js`
3. **Add navigation**: `Stack.Screen` or `Tab.Screen`
4. **Handle navigation**: `navigation.navigate('ScreenName')`

### Add a New API Service

1. **Create file** in `app/services/newService.js`
2. **Export service**: `export const newService = { ... }`
3. **Use in screens**: `import { newService } from '../services'`

### Make a Database Query

```javascript
// Read
const doc = await getDoc(doc(db, 'users', uid));

// Write
await setDoc(doc(db, 'users', uid), data);

// Update
await updateDoc(doc(db, 'users', uid), { field: value });

// Delete
await deleteDoc(doc(db, 'users', uid));

// Query
const q = query(collection(db, 'meals'), where('uid', '==', uid));
const snapshot = await getDocs(q);
```

### Handle Errors

```javascript
try {
  const result = await someAsyncOperation();
} catch (error) {
  console.error('Error:', error);
  Alert.alert('Error', error.message);
} finally {
  setLoading(false);
}
```

### Add Loading States

```javascript
const [loading, setLoading] = useState(false);

const handleAction = async () => {
  setLoading(true);
  try {
    // Do work
  } finally {
    setLoading(false);
  }
};

// Use in button
<TouchableOpacity disabled={loading}>
  {loading ? <ActivityIndicator /> : <Text>Submit</Text>}
</TouchableOpacity>
```

---

## Debugging Tips

### Enable React Native Debugger
```bash
# Install (one time)
npm install --save-dev react-native-debugger

# Open DevTools
Ctrl+M (Android) or Cmd+D (iOS) → Enable Remote JS Debugging
```

### Check Firebase Rules
```
Go to Firebase Console > Firestore > Rules
```

### View Logs
```bash
# Terminal logs
npm start  # See all logs here

# Device logs
adb logcat  # Android
xcrun simctl spawn booted log stream --predicate 'eventMessage contains "ReactNative"'  # iOS
```

### Common Console Commands
```javascript
console.log(value);      // Log value
console.warn(message);   // Warning
console.error(error);    // Error
debugger;                // Pause execution
```

---

## Performance Tips

1. **Memoize components**: `React.memo(Component)`
2. **Use callbacks**: `useCallback` for event handlers
3. **Lazy load images**: `FastImage` or `Image`
4. **Optimize lists**: `FlatList` with `keyExtractor`
5. **Cache data**: Use AsyncStorage for frequently accessed data

---

## Testing

```bash
# Run tests
npm test

# Check coverage
npm test -- --coverage
```

Example test:
```javascript
import { validators } from '../app/utils/validators';

describe('BMI Calculator', () => {
  test('calculates correct BMI', () => {
    const bmi = validators.calculateBMI(70, 175);
    expect(bmi).toEqual(22.9);
  });
});
```

---

## Deployment

### Build for Production

**Android:**
```bash
npm run build:android
# Follow Firebase App Distribution steps
```

**iOS:**
```bash
npm run build:ios
# Follow TestFlight steps
```

---

## Useful Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Formik](https://formik.org/)
- [Yup Validation](https://github.com/jquense/yup)

---

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "Add feature description"

# Push to remote
git push origin feature/feature-name

# Create pull request
# Merge after review
```

---

## Code Style Guide

```javascript
// Use const/let, not var
const myVar = 'value';

// Use arrow functions
const myFunc = () => {};

// Use async/await, not .then()
const result = await asyncFunc();

// Destructure imports
import { func1, func2 } from './module';

// Components should be exported as default
export default MyComponent;

// Services should be exported as named exports
export const myService = { ... };
```

---

## Support

- Check [README.md](./README.md) for user guide
- Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for installation
- Review service files for API usage
- Check error messages in console logs

Happy coding! 🚀

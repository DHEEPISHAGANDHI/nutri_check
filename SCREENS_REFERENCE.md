# Nutricion App - Screen Reference

## Authentication Screens

### 1. LoginScreen (`app/screens/auth/LoginScreen.js`)
**Purpose**: User login with email and password

**Fields**:
- Email (validated email format)
- Password (minimum 6 characters)

**Actions**:
- Login button
- Sign up redirect

**Validation**:
- Email format check
- Password length validation

**On Success**: Navigate to home screen

---

### 2. SignUpScreen (`app/screens/auth/SignUpScreen.js`)
**Purpose**: New user registration

**Fields**:
- Full Name (min 2 characters)
- Email (unique, valid format)
- Password (min 6 characters)
- Confirm Password (must match)

**Actions**:
- Create Account button
- Login redirect

**Validation**:
- All fields required
- Email uniqueness
- Password strength
- Password confirmation

**On Success**: Create user in Firebase → Navigate to health profile

---

## Health Profile Screens

### 3. HealthProfileScreen (`app/screens/health/HealthProfileScreen.js`)
**Purpose**: Collect health information on first login

**Fields**:
- Age (10-120)
- Height (50-300 cm)
- Weight (20-500 kg)
- Gender (Male/Female/Other)
- Activity Level (5 options)
- Dietary Goal (5 options)
- Dietary Restrictions (optional)
- Health Issues (optional)

**Features**:
- BMI calculation
- Form validation with error messages
- Loading state during save

**On Success**: Save to Firestore → Navigate to home

---

### 4. EditHealthProfileScreen (`app/screens/health/EditHealthProfileScreen.js`)
**Purpose**: Update health information anytime

**Same fields as HealthProfileScreen**

**Features**:
- Pre-fills current data
- Updates only changed fields
- Shows loading state

**Navigation**: Profile screen edit button → This screen

---

## Home Screens

### 5. HomeScreen (`app/screens/home/HomeScreen.js`)
**Purpose**: Dashboard and main navigation hub

**Displays**:
- Welcome message with user name
- Quick stats (weight, BMI, goal)
- Action cards:
  - Analyze Meal → MealAnalysisScreen
  - Ask NutriBot → ChatbotScreen
  - Meal History → MealHistoryScreen
  - My Profile → ProfileScreen
- Daily health tip
- Logout button

**Data Loaded**:
- User profile
- Health profile
- Checks if health profile complete

---

## Meal Screens

### 6. MealAnalysisScreen (`app/screens/meals/MealAnalysisScreen.js`)
**Purpose**: Analyze food images for nutrition

**Features**:
1. Image Selection
   - Upload from gallery
   - Take photo with camera
   - Display selected image

2. Food Recognition
   - AI recognizes foods (Clarifai API)
   - Shows confidence scores

3. Nutrition Analysis
   - Fetches nutrition data (Edamam API)
   - Shows:
     - Total calories
     - Protein, carbs, fat
     - Vitamins & minerals
   - Macro ratio visualization

4. Save Meal
   - Saves to user's meal history
   - Stores image URL
   - Records timestamp

**Data Saved to Firebase**:
```
users/{uid}/meals/{mealId}
├── foodItems: []
├── totalNutrients: {}
├── macroRatio: {}
├── imageUrl: string
└── createdAt: timestamp
```

---

### 7. MealHistoryScreen (`app/screens/meals/MealHistoryScreen.js`)
**Purpose**: View past meals and nutrition trends

**Displays**:
1. Summary (Last 7 days)
   - Total calories
   - Average calories per meal
   - Total protein, carbs, fat

2. Meal List
   - Meal image
   - Date & time
   - Foods consumed
   - Nutrition breakdown
   - Click to expand

**Data Source**: Firestore `users/{uid}/meals`

---

## Chatbot Screen

### 8. ChatbotScreen (`app/screens/chatbot/ChatbotScreen.js`)
**Purpose**: AI health & nutrition assistant

**Features**:
1. Chat Interface
   - Message history
   - User messages (blue bubbles)
   - Bot messages (white bubbles)
   - Auto-scroll to latest

2. Input Area
   - Text input field
   - Send button
   - Loading indicator

3. Quick Actions
   - "💪 Weight Loss"
   - "🥚 Protein"
   - "🥗 Meal Ideas"

**API**: OpenAI GPT-3.5-turbo

**System Prompt**: NutriBot (health-focused responses)

**Context**: Maintains conversation history for better responses

---

## Profile Screens

### 9. ProfileScreen (`app/screens/profile/ProfileScreen.js`)
**Purpose**: View & manage user profile

**Displays**:
1. Profile Header
   - Avatar with initials
   - User name
   - Email address

2. Health Information
   - Age, height, weight, BMI
   - BMI category (Underweight/Normal/Overweight/Obese)
   - Gender, activity level, goal
   - Dietary restrictions
   - Health issues
   - Edit button → EditHealthProfileScreen

3. Account Settings
   - Notifications
   - Privacy & Security
   - Terms & Conditions
   - Help & Support

4. Footer
   - App version
   - Logout button

---

### 10. EditHealthProfileScreen
**Same as HealthProfileScreen but for editing existing data**

---

## Screen Navigation Map

```
┌─────────────────────────────────────────────────────────┐
│                    App Entry (App.js)                   │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
   NOT LOGGED IN               LOGGED IN
        │                             │
    ┌───▼────┐                   ┌───▼──────────────┐
    │ Auth    │                   │ Bottom Tabs      │
    │ Stack   │                   │ Navigation       │
    └───┬────┘                   └───┬──────────────┘
        │                            │
    ┌───┴─────────┐         ┌───────┼───────┬────────┬────┐
    │             │         │       │       │        │    │
┌───▼──┐    ┌────▼──┐   ┌──▼──┐ ┌─▼───┐ ┌─▼──┐ ┌──▼──┐
│Login │    │SignUp │   │Home │ │Meals│ │Chat│ │Prof│
└──┬───┘    └───────┘   └──┬──┘ └┬──┬─┘ └────┘ └──┬──┘
   │                       │    │  │               │
   │                       │    │  └─┐          ┌──┴──┐
┌──▼─────────┐            │    │    │          │     │
│ Health     │            │    │  ┌─▼──────┐  ┌▼──┐  │
│ Profile    │            │    │  │Meal    │  │Hlth│  │
│ (1st time) │            │    │  │History │  │Edt │  │
└────────────┘            │    │  └────────┘  └────┘  │
                          │    │               │
                          │    └──────┬────────┘
                          │           │
                    ┌─────┴─────┐
                    │   Meal    │
                    │ Analysis  │
                    └───────────┘
```

---

## Screen Data Flow

### Authentication Flow
```
SignUp → Firebase Create User → Set User Profile → Health Profile
   ↓                                                   ↓
Login → Firebase Auth → Check Health Profile → Home ← Connected
```

### Meal Analysis Flow
```
MealAnalysisScreen
    ↓
Pick Image (Gallery/Camera)
    ↓
Clarifai API → Recognize Foods
    ↓
Edamam API → Get Nutrition Data
    ↓
Display Analysis
    ↓
Save Button → Firestore
    ↓
Success Alert → Clear Form
```

### Profile Update Flow
```
ProfileScreen → Edit Button
    ↓
EditHealthProfileScreen (Pre-filled)
    ↓
User Makes Changes
    ↓
Update Button → Firestore
    ↓
Success → Back to ProfileScreen
```

---

## Loading States

All screens use `loading` state for async operations:

```javascript
const [loading, setLoading] = useState(false);

// Set true when starting request
setLoading(true);

// Show ActivityIndicator during loading
{loading ? <ActivityIndicator /> : <Button />}

// Set false when request completes
setLoading(false);
```

---

## Error Handling

All screens implement error handling:

```javascript
try {
  // Operation
} catch (error) {
  Alert.alert('Error', error.message);
} finally {
  setLoading(false);
}
```

---

## Testing Screens

### Test Login/SignUp
1. Click SignUp
2. Enter test data
3. Check Firebase Console for new user

### Test Health Profile
1. After signup, should auto-open
2. Fill all fields
3. Click Save
4. Should redirect to Home

### Test Meal Analysis
1. Click "Meals" tab
2. Take or upload photo
3. Click "Analyze Meal"
4. Check nutrition appears
5. Click "Save Meal"

### Test Chatbot
1. Click "Assistant" tab
2. Type question or use quick button
3. Should get AI response

### Test Profile
1. Click "Profile" tab
2. See health info
3. Click edit
4. Change value
5. Save

---

This covers all 10 screens with their purposes, features, and data flow! 🚀

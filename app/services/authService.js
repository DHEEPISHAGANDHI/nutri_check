import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'app_users';
const USER_TOKEN_KEY = 'userToken';

const readUsers = async () => {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : {};
};

const writeUsers = async (users) => {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const makeUid = () => `${Date.now()}_${Math.floor(Math.random() * 10000)}`;

export const authService = {
  signUp: async (email, password, name) => {
    const users = await readUsers();
    const exists = Object.values(users).find((u) => u.email === email);
    if (exists) throw new Error('Email already in use');

    const uid = makeUid();
    const user = {
      uid,
      email,
      password,
      displayName: name,
      createdAt: new Date().toISOString(),
      healthProfileCompleted: false,
      profilePictureUrl: null,
    };

    users[uid] = user;
    await writeUsers(users);
    await AsyncStorage.setItem(USER_TOKEN_KEY, uid);
    return { uid, email, displayName: name };
  },

  signIn: async (email, password) => {
    const users = await readUsers();
    const user = Object.values(users).find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid credentials');
    await AsyncStorage.setItem(USER_TOKEN_KEY, user.uid);
    return { uid: user.uid, email: user.email, displayName: user.displayName };
  },

  signOut: async () => {
    await AsyncStorage.removeItem(USER_TOKEN_KEY);
  },

  getCurrentUser: async () => {
    try {
      const token = await AsyncStorage.getItem(USER_TOKEN_KEY);
      return token;
    } catch (e) {
      return null;
    }
  },

  getUserProfile: async (uid) => {
    const users = await readUsers();
    return users[uid] || null;
  },

  updateUserProfile: async (uid, data) => {
    const users = await readUsers();
    if (!users[uid]) throw new Error('User not found');
    users[uid] = { ...users[uid], ...data };
    await writeUsers(users);
  },

  setHealthProfile: async (uid, healthData) => {
    const users = await readUsers();
    if (!users[uid]) throw new Error('User not found');
    users[uid].healthProfile = { ...healthData, completedAt: new Date().toISOString() };
    users[uid].healthProfileCompleted = true;
    await writeUsers(users);
  },

  getHealthProfile: async (uid) => {
    const users = await readUsers();
    return users[uid]?.healthProfile || null;
  },
};

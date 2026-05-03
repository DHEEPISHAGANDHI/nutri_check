import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from './app/context/AuthContext';
import { authService } from './app/services/authService';
import RootNavigator from './app/navigation/RootNavigator';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [state, dispatch] = React.useReducer(
    (prevState, action) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.payload,
            isLoading: false,
          };
        case 'SIGN_IN':
          return {
            ...prevState,
            isSignout: false,
            userToken: action.payload,
          };
        case 'SIGN_OUT':
          return {
            ...prevState,
            isSignout: true,
            userToken: null,
          };
        case 'SIGN_UP':
          return {
            ...prevState,
            isSignout: false,
            userToken: action.payload,
          };
      }
    },
    {
      isLoading: true,
      isSignout: false,
      userToken: null,
    }
  );

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        // Check if user is already logged in
        const token = await authService.getCurrentUser();
        dispatch({ type: 'RESTORE_TOKEN', payload: token });
      } catch (e) {
        // Restoring token failed
        console.log('Failed to restore token:', e);
      } finally {
        SplashScreen.hideAsync();
      }
    };

    bootstrapAsync();
  }, []);

  const authContext = React.useMemo(
    () => ({
      signIn: async (email, password) => {
        try {
          const user = await authService.signIn(email, password);
          dispatch({ type: 'SIGN_IN', payload: user.uid });
          return { success: true };
        } catch (error) {
          return { success: false, error: error.message };
        }
      },
      signUp: async (email, password, name) => {
        try {
          const user = await authService.signUp(email, password, name);
          dispatch({ type: 'SIGN_UP', payload: user.uid });
          return { success: true };
        } catch (error) {
          return { success: false, error: error.message };
        }
      },
      signOut: async () => {
        try {
          await authService.signOut();
          dispatch({ type: 'SIGN_OUT' });
        } catch (error) {
          console.log('Sign out error:', error);
        }
      },
      signUp: async (email, password, name) => {
        try {
          const user = await authService.signUp(email, password, name);
          dispatch({ type: 'SIGN_UP', payload: user.uid });
          return { success: true };
        } catch (error) {
          return { success: false, error: error.message };
        }
      },
    }),
    []
  );

  return (
    <AuthContext.Provider value={{ ...authContext, user: state.userToken }}>
      <NavigationContainer>
        <RootNavigator state={state} />
      </NavigationContainer>
      <StatusBar barStyle="dark-content" />
    </AuthContext.Provider>
  );
}

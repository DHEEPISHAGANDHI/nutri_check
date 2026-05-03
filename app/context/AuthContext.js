import React from 'react';

export const AuthContext = React.createContext({
  user: null,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
});

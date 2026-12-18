import { createContext, useContext, useMemo, useState } from 'react';
import { adminLogin } from '../api/client';

const TOKEN_KEY = 'maplecars_admin_token';
const USER_KEY = 'maplecars_admin_user';

const AuthContext = createContext(null);

// localStorage does not exist while pre-rendering at build time.
const readStorage = (key) => (typeof window === 'undefined' ? null : window.localStorage.getItem(key));

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStorage(TOKEN_KEY));
  const [username, setUsername] = useState(() => readStorage(USER_KEY));

  const login = async (user, password) => {
    const data = await adminLogin(user, password);
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, data.username);
    setToken(data.token);
    setUsername(data.username);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUsername(null);
  };

  const value = useMemo(
    () => ({ token, username, isAuthenticated: Boolean(token), login, logout }),
    [token, username],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}

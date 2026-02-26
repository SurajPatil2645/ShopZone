import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = [
  { email: 'demo@store.com', password: 'demo123', name: 'Alex Johnson', avatar: 'AJ' },
  { email: 'user@example.com', password: 'password', name: 'Sam Smith', avatar: 'SS' },
];

const STORAGE_KEY = 'shopzone_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError('');
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const demoUser = DEMO_USERS.find(
        (u) => u.email === email && u.password === password
      );
      if (demoUser) {
        const userData = {
          id: Math.random().toString(36).substr(2, 9),
          name: demoUser.name,
          email: demoUser.email,
          avatar: demoUser.avatar,
          token: 'fake-jwt-token-' + Date.now(),
          createdAt: new Date().toISOString(),
        };
        setUser(userData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
        return { success: true };
      }
      // Accept any valid email/password combo
      if (email && password && password.length >= 6 && email.includes('@')) {
        const namePart = email.split('@')[0];
        const name = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        const avatar = name.slice(0, 2).toUpperCase();
        const userData = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
          avatar,
          token: 'fake-jwt-token-' + Date.now(),
          createdAt: new Date().toISOString(),
        };
        setUser(userData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
        return { success: true };
      }
      const errMsg =
        password.length < 6
          ? 'Password must be at least 6 characters'
          : 'Invalid email or password';
      setError(errMsg);
      return { success: false, error: errMsg };
    } catch (err) {
      const errMsg = 'Login failed. Please try again.';
      setError(errMsg);
      return { success: false, error: errMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setLoading(true);
    setError('');
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (!name || !email || !password) {
        setError('All fields are required');
        return { success: false, error: 'All fields are required' };
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return { success: false, error: 'Password must be at least 6 characters' };
      }
      const avatar = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        avatar,
        token: 'fake-jwt-token-' + Date.now(),
        createdAt: new Date().toISOString(),
      };
      setUser(userData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      return { success: true };
    } catch {
      const errMsg = 'Registration failed. Please try again.';
      setError(errMsg);
      return { success: false, error: errMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const updateUser = useCallback((profileData) => {
    if (user) {
      const updatedUser = {
        ...user,
        ...profileData,
      };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    }
  }, [user]);

  const clearError = useCallback(() => setError(''), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        error,
        login,
        register,
        logout,
        updateUser,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

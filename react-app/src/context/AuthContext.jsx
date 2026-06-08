import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('token')));

  useEffect(() => {
    if (!localStorage.getItem('token')) return;

    authService.me()
      .then(({ data }) => setUser(data))
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    async login(payload) {
      const { data } = await authService.login(payload);
      localStorage.setItem('token', data.token);
      setUser(data.user);
      return data.user;
    },
    async register(payload) {
      const { data } = await authService.register(payload);
      localStorage.setItem('token', data.token);
      setUser(data.user);
      return data.user;
    },
    async logout() {
      await authService.logout().catch(() => null);
      localStorage.removeItem('token');
      setUser(null);
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { connectSocket, disconnectSocket } from '../services/socket';

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    const token = localStorage.getItem('fixmate_token');

    if (!token) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get('/auth/me');

      setUser(data.user);
      setProfile(data.profile);

      connectSocket(token);
    } catch {
      localStorage.removeItem('fixmate_token');
      setUser(null);
      setProfile(null);
      disconnectSocket();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function login(email, password) {
    const { data } = await api.post('/auth/login', {
      email,
      password,
    });

    localStorage.setItem('fixmate_token', data.token);

    setUser(data.user);

    connectSocket(data.token);

    const me = await api.get('/auth/me');

    setProfile(me.data.profile);

    return data.user;
  }

  async function register(payload, technician = false) {
    const url = technician
      ? '/auth/register/technician'
      : '/auth/register';

    const { data } = await api.post(url, payload);

    localStorage.setItem('fixmate_token', data.token);

    setUser(data.user);

    connectSocket(data.token);

    const me = await api.get('/auth/me');

    setProfile(me.data.profile);

    return data.user;
  }

  function logout() {
    localStorage.removeItem('fixmate_token');

    setUser(null);
    setProfile(null);

    disconnectSocket();
  }

  const value = useMemo(
    () => ({
      user,
      profile,
      loading,
      login,
      register,
      logout,
      refresh,
    }),
    [user, profile, loading]
  );

  return (
    <Ctx.Provider value={value}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(Ctx);

  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return ctx;
}
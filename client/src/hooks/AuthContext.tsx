import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import api from '../services/api';
import { connectSocket, disconnectSocket } from '../services/socket';
import type { TechnicianProfile, User } from '../types';

type AuthState = {
  user: User | null;
  profile: TechnicianProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: Record<string, unknown>, technician?: boolean) => Promise<User>;
  logout: () => void;
  refresh: () => Promise<void>;
};

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<TechnicianProfile | null>(null);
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
      disconnectSocket();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('fixmate_token', data.token);
    setUser(data.user);
    connectSocket(data.token);
    const me = await api.get('/auth/me');
    setProfile(me.data.profile);
    return data.user as User;
  }

  async function register(payload: Record<string, unknown>, technician = false) {
    const url = technician ? '/auth/register/technician' : '/auth/register';
    const { data } = await api.post(url, payload);
    localStorage.setItem('fixmate_token', data.token);
    setUser(data.user);
    connectSocket(data.token);
    const me = await api.get('/auth/me');
    setProfile(me.data.profile);
    return data.user as User;
  }

  function logout() {
    localStorage.removeItem('fixmate_token');
    setUser(null);
    setProfile(null);
    disconnectSocket();
  }

  const value = useMemo(
    () => ({ user, profile, loading, login, register, logout, refresh }),
    [user, profile, loading]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth');
  return ctx;
}

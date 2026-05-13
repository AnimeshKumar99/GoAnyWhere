import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

const storedToken = localStorage.getItem('ga_token');
const storedUser = localStorage.getItem('ga_user');

export const useAuthStore = create<AuthState>((set) => ({
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  setAuth: (user, token) => {
    localStorage.setItem('ga_token', token);
    localStorage.setItem('ga_user', JSON.stringify(user));
    set({ user, token });
  },
  clearAuth: () => {
    localStorage.removeItem('ga_token');
    localStorage.removeItem('ga_user');
    set({ user: null, token: null });
  },
}));

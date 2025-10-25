import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const MOCK_CREDENTIALS = {
  email: 'teste@teste.com',
  password: '123456789XYZ'
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: async (email: string, password: string) => {
        console.log('Attempting login with:', { email, password });
        
        if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
          const user: User = {
            email,
            isAuthenticated: true
          };
          set({ user });
          console.log('Login successful');
          return true;
        }
        console.log('Login failed');
        return false;
      },
      logout: () => {
        console.log('Logging out');
        set({ user: null });
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);
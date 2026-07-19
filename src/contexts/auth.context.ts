import { createContext, useContext } from 'react';
import type { User } from '@/types/user.types';

export interface AuthContextValue {
  /** Current authenticated user, or null */
  user: User | null;
  /** Auth token string, or null */
  token: string | null;
  /** Whether user is authenticated (has token + user) */
  isAuthenticated: boolean;
  /** Whether initial auth state is being loaded */
  isLoading: boolean;
  /** Set user after login/register */
  setUser: (user: User) => void;
  /** Store token and user after successful login */
  loginWithToken: (token: string, user: User) => void;
  /** Clear auth state and redirect to login */
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

import { type ReactNode, useState, useCallback, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { AuthContext } from '@/contexts/auth.context';
import { getAccessToken, setAccessToken } from '@/api/interceptors/auth.interceptor';
import { ROUTES } from '@/constants/routes';
import type { User } from '@/types/user.types';
import toast from 'react-hot-toast';

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Auth provider managing user session state via localStorage tokens.
 *
 * On mount: reads token from localStorage. If token exists, user is
 * considered authenticated (user data is stored in localStorage too).
 *
 * No refresh tokens. No session hydration API call.
 * Login stores token + user → localStorage.
 * Logout clears both.
 *
 * Listens for 'auth:logout' events dispatched by the auth interceptor
 * on 401 responses.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUserState] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const storedToken = getAccessToken();
      const storedUser = localStorage.getItem('fashionverse_user');

      if (storedToken && storedUser) {
        setTokenState(storedToken);
        setUserState(JSON.parse(storedUser));
      }
    } catch {
      // Corrupted localStorage — clear it
      setAccessToken(null);
      localStorage.removeItem('fashionverse_user');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Listen for forced logout from auth interceptor (on 401)
  useEffect(() => {
    const handleLogout = () => {
      setAccessToken(null);
      localStorage.removeItem('fashionverse_user');
      setTokenState(null);
      setUserState(null);
      navigate(ROUTES.LOGIN, { replace: true });
      toast.error('Your session has expired. Please log in again.');
    };

    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, [navigate]);

  const loginWithToken = useCallback((newToken: string, newUser: User) => {
    setAccessToken(newToken);
    localStorage.setItem('fashionverse_user', JSON.stringify(newUser));
    setTokenState(newToken);
    setUserState(newUser);
  }, []);

  const setUser = useCallback((newUser: User) => {
    localStorage.setItem('fashionverse_user', JSON.stringify(newUser));
    setUserState(newUser);
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);
    localStorage.removeItem('fashionverse_user');
    setTokenState(null);
    setUserState(null);
    navigate(ROUTES.LOGIN, { replace: true });
  }, [navigate]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: !!token && !!user,
      isLoading,
      setUser,
      loginWithToken,
      logout,
    }),
    [user, token, isLoading, setUser, loginWithToken, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

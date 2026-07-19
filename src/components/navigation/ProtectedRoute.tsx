import { Navigate, Outlet } from 'react-router';
import { useAuth } from '@/contexts/auth.context';
import { ROUTES } from '@/constants/routes';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';

/**
 * Protected route guard — requires authentication.
 * Redirects to login if not authenticated.
 * Shows loading screen while session is being hydrated.
 */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Outlet />;
}

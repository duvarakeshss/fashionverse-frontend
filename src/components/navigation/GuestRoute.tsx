import { Navigate, Outlet } from 'react-router';
import { useAuth } from '@/contexts/auth.context';
import { ROUTES } from '@/constants/routes';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';

/**
 * Guest route guard — only accessible when NOT authenticated.
 * Redirects to dashboard if user is already logged in.
 */
export function GuestRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <Outlet />;
}

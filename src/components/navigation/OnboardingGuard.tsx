import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '@/contexts/auth.context';
import { ROUTES } from '@/constants/routes';

/**
 * Onboarding guard — checks if user profile is reasonably complete.
 *
 * Backend doesn't have an `onboardingCompleted` flag.
 * Instead, we check if key profile fields are filled (heuristic).
 * If profile is bare (no age, gender, or preferred_style), redirect to onboarding.
 */
export function OnboardingGuard() {
  const { user } = useAuth();
  const location = useLocation();

  // Heuristic: user has completed onboarding if they have at least
  // some profile fields filled (age OR gender OR preferred_style)
  const hasCompletedProfile = user && (
    user.age !== null ||
    user.gender !== null ||
    (user.preferred_style !== null && user.preferred_style.length > 0)
  );

  // If profile is bare, redirect to onboarding
  if (user && !hasCompletedProfile) {
    // Don't redirect if already on an onboarding route
    if (!location.pathname.startsWith('/onboarding')) {
      return <Navigate to={ROUTES.ONBOARDING_WELCOME} replace />;
    }
  }

  return <Outlet />;
}

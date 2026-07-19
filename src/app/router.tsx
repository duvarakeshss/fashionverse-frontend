import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';

// Lazy-loaded pages
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
const VerifyPage = lazy(() => import('@/features/auth/pages/VerifyPage'));

const WelcomePage = lazy(() => import('@/features/onboarding/pages/WelcomePage'));
const IdentityPage = lazy(() => import('@/features/onboarding/pages/IdentityPage'));
const PalettePage = lazy(() => import('@/features/onboarding/pages/PalettePage'));
const LifestylePage = lazy(() => import('@/features/onboarding/pages/LifestylePage'));
const StandardsPage = lazy(() => import('@/features/onboarding/pages/StandardsPage'));
const WardrobeUploadPage = lazy(() => import('@/features/onboarding/pages/WardrobeUploadPage'));
const ReadyPage = lazy(() => import('@/features/onboarding/pages/ReadyPage'));

const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'));

const ClosetPage = lazy(() => import('@/features/wardrobe/pages/ClosetPage'));
const UploadPage = lazy(() => import('@/features/wardrobe/pages/UploadPage'));
const ItemDetailPage = lazy(() => import('@/features/wardrobe/pages/ItemDetailPage'));

const TodayOutfitPage = lazy(() => import('@/features/outfits/pages/TodayOutfitPage'));
const OutfitDetailPage = lazy(() => import('@/features/outfits/pages/OutfitDetailPage'));

const WeeklyPlannerPage = lazy(() => import('@/features/planner/pages/WeeklyPlannerPage'));
const SpecialOccasionPage = lazy(() => import('@/features/planner/pages/SpecialOccasionPage'));

const ShoppingModePage = lazy(() => import('@/features/shopping/pages/ShoppingModePage'));
const UpgradeWardrobePage = lazy(() => import('@/features/shopping/pages/UpgradeWardrobePage'));

const AnalyticsDashboardPage = lazy(() => import('@/features/analytics/pages/AnalyticsDashboardPage'));

const NotificationsPage = lazy(() => import('@/features/notifications/pages/NotificationsPage'));
const ProfilePage = lazy(() => import('@/features/profile/pages/ProfilePage'));
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage'));
const HelpPage = lazy(() => import('@/features/help/pages/HelpPage'));

const NotFoundPage = lazy(() => import('@/components/feedback/NotFoundPage'));
const UnauthorizedPage = lazy(() => import('@/components/feedback/UnauthorizedPage'));

// Layouts
import { RootLayout } from '@/layouts/RootLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { AppLayout } from '@/layouts/AppLayout';
import { OnboardingLayout } from '@/layouts/OnboardingLayout';
import { MinimalLayout } from '@/layouts/MinimalLayout';

// Guards
import { ProtectedRoute } from '@/components/navigation/ProtectedRoute';
import { GuestRoute } from '@/components/navigation/GuestRoute';
import { OnboardingGuard } from '@/components/navigation/OnboardingGuard';

/**
 * Suspense wrapper for lazy-loaded pages.
 */
function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingScreen />}>{children}</Suspense>;
}

/**
 * Application router configuration.
 * Auth flow: Register → Verify Email → Login → Dashboard.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      // Root redirect
      {
        path: ROUTES.HOME,
        element: <Navigate to={ROUTES.DASHBOARD} replace />,
      },

      // Guest routes (unauthenticated only)
      {
        element: <GuestRoute />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              {
                path: ROUTES.LOGIN,
                element: (
                  <SuspenseWrapper>
                    <LoginPage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.REGISTER,
                element: (
                  <SuspenseWrapper>
                    <RegisterPage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.VERIFY_EMAIL,
                element: (
                  <SuspenseWrapper>
                    <VerifyPage />
                  </SuspenseWrapper>
                ),
              },
            ],
          },
        ],
      },

      // Onboarding routes (authenticated, profile incomplete)
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: ROUTES.ONBOARDING,
            element: <OnboardingLayout />,
            children: [
              {
                index: true,
                element: <Navigate to={ROUTES.ONBOARDING_WELCOME} replace />,
              },
              {
                path: ROUTES.ONBOARDING_WELCOME,
                element: (
                  <SuspenseWrapper>
                    <WelcomePage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.ONBOARDING_IDENTITY,
                element: (
                  <SuspenseWrapper>
                    <IdentityPage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.ONBOARDING_PALETTE,
                element: (
                  <SuspenseWrapper>
                    <PalettePage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.ONBOARDING_LIFESTYLE,
                element: (
                  <SuspenseWrapper>
                    <LifestylePage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.ONBOARDING_STANDARDS,
                element: (
                  <SuspenseWrapper>
                    <StandardsPage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.ONBOARDING_WARDROBE_UPLOAD,
                element: (
                  <SuspenseWrapper>
                    <WardrobeUploadPage />
                  </SuspenseWrapper>
                ),
              },
              {
                path: ROUTES.ONBOARDING_READY,
                element: (
                  <SuspenseWrapper>
                    <ReadyPage />
                  </SuspenseWrapper>
                ),
              },
            ],
          },
        ],
      },

      // Protected routes (authenticated)
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <OnboardingGuard />,
            children: [
              {
                element: <AppLayout />,
                children: [
                  {
                    path: ROUTES.DASHBOARD,
                    element: (
                      <SuspenseWrapper>
                        <DashboardPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.CLOSET,
                    element: (
                      <SuspenseWrapper>
                        <ClosetPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.CLOSET_UPLOAD,
                    element: (
                      <SuspenseWrapper>
                        <UploadPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.CLOSET_ITEM,
                    element: (
                      <SuspenseWrapper>
                        <ItemDetailPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.OUTFITS_TODAY,
                    element: (
                      <SuspenseWrapper>
                        <TodayOutfitPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.OUTFIT_DETAIL,
                    element: (
                      <SuspenseWrapper>
                        <OutfitDetailPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.PLANNER,
                    element: (
                      <SuspenseWrapper>
                        <WeeklyPlannerPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.PLANNER_OCCASION,
                    element: (
                      <SuspenseWrapper>
                        <SpecialOccasionPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.SHOPPING,
                    element: (
                      <SuspenseWrapper>
                        <ShoppingModePage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.SHOPPING_UPGRADE,
                    element: (
                      <SuspenseWrapper>
                        <UpgradeWardrobePage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.ANALYTICS,
                    element: (
                      <SuspenseWrapper>
                        <AnalyticsDashboardPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.NOTIFICATIONS,
                    element: (
                      <SuspenseWrapper>
                        <NotificationsPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.PROFILE,
                    element: (
                      <SuspenseWrapper>
                        <ProfilePage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.SETTINGS,
                    element: (
                      <SuspenseWrapper>
                        <SettingsPage />
                      </SuspenseWrapper>
                    ),
                  },
                  {
                    path: ROUTES.HELP,
                    element: (
                      <SuspenseWrapper>
                        <HelpPage />
                      </SuspenseWrapper>
                    ),
                  },
                ],
              },
            ],
          },
        ],
      },

      // Public routes
      {
        element: <MinimalLayout />,
        children: [
          {
            path: ROUTES.UNAUTHORIZED,
            element: (
              <SuspenseWrapper>
                <UnauthorizedPage />
              </SuspenseWrapper>
            ),
          },
          {
            path: ROUTES.NOT_FOUND,
            element: (
              <SuspenseWrapper>
                <NotFoundPage />
              </SuspenseWrapper>
            ),
          },
        ],
      },
    ],
  },
]);

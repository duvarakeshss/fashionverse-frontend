/**
 * Route path constants — single source of truth for all application routes.
 */
export const ROUTES = {
  // Public
  HOME: '/',
  NOT_FOUND: '*',
  UNAUTHORIZED: '/unauthorized',

  // Guest (unauthenticated only)
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_EMAIL: '/verify-email',

  // Onboarding (authenticated, profile incomplete)
  ONBOARDING: '/onboarding',
  ONBOARDING_WELCOME: '/onboarding/welcome',
  ONBOARDING_IDENTITY: '/onboarding/identity',
  ONBOARDING_PALETTE: '/onboarding/palette',
  ONBOARDING_LIFESTYLE: '/onboarding/lifestyle',
  ONBOARDING_STANDARDS: '/onboarding/standards',
  ONBOARDING_WARDROBE_UPLOAD: '/onboarding/wardrobe-upload',
  ONBOARDING_READY: '/onboarding/ready',

  // Protected (authenticated)
  DASHBOARD: '/dashboard',

  CLOSET: '/closet',
  CLOSET_ITEM: '/closet/:itemId',
  CLOSET_UPLOAD: '/closet/upload',

  OUTFITS: '/outfits',
  OUTFITS_TODAY: '/outfits/today',
  OUTFIT_DETAIL: '/outfits/:outfitId',

  PLANNER: '/planner',
  PLANNER_OCCASION: '/planner/occasion',

  SHOPPING: '/shopping',
  SHOPPING_UPGRADE: '/shopping/upgrade',

  ANALYTICS: '/analytics',

  NOTIFICATIONS: '/notifications',

  PROFILE: '/profile',
  SETTINGS: '/settings',
  HELP: '/help',
} as const;

/**
 * Helper to build dynamic routes with parameters.
 */
export const buildRoute = {
  closetItem: (itemId: string) => `/closet/${itemId}`,
  outfitDetail: (outfitId: string) => `/outfits/${outfitId}`,
} as const;

/**
 * Ordered onboarding step routes — used by OnboardingLayout for step navigation.
 */
export const ONBOARDING_STEPS = [
  ROUTES.ONBOARDING_WELCOME,
  ROUTES.ONBOARDING_IDENTITY,
  ROUTES.ONBOARDING_PALETTE,
  ROUTES.ONBOARDING_LIFESTYLE,
  ROUTES.ONBOARDING_STANDARDS,
  ROUTES.ONBOARDING_WARDROBE_UPLOAD,
  ROUTES.ONBOARDING_READY,
] as const;


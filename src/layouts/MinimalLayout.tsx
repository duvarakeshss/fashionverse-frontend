import { Outlet, Link } from 'react-router';
import { ROUTES } from '@/constants/routes';

/**
 * Minimal layout for error pages (404, unauthorized, maintenance).
 * Centered content with a link back to home.
 */
export function MinimalLayout() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4">
      <Outlet />
      <Link
        to={ROUTES.HOME}
        className="text-accent hover:text-accent-hover mt-8 text-sm font-medium transition-colors"
      >
        ← Back to home
      </Link>
    </div>
  );
}

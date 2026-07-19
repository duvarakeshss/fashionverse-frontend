import { Outlet } from 'react-router';
import { Providers } from '@/app/providers';

/**
 * Root layout — wraps the entire app with providers.
 * This is the outermost layout in the router tree.
 * Providers are placed here because AuthProvider needs Router context.
 */
export function RootLayout() {
  return (
    <Providers>
      <div className="min-h-dvh bg-background text-foreground">
        <Outlet />
      </div>
    </Providers>
  );
}

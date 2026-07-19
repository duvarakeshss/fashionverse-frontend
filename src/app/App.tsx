import { RouterProvider } from 'react-router';
import { router } from './router';
import { Providers } from './providers';

/**
 * Root application component.
 * Wraps the router in the composed provider tree.
 */
export default function App() {
  return <RouterProvider router={router} />;
}

/**
 * App wrapped with providers — used in main.tsx.
 * Note: AuthProvider needs Router context, so providers are inside RouterProvider.
 * We use the router's root layout to inject providers.
 */
export { App };

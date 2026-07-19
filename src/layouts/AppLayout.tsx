import { Outlet } from 'react-router';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNavigation } from '@/components/layout/BottomNavigation';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MEDIA_QUERIES } from '@/constants/breakpoints';

/**
 * Main application layout for authenticated users.
 *
 * Desktop/Laptop: Fixed sidebar (left) + top navbar + scrollable content
 * Tablet/Mobile: Top navbar + scrollable content + bottom tab navigation
 */
export function AppLayout() {
  const isMobile = useMediaQuery(MEDIA_QUERIES.MOBILE);
  const isDesktop = useMediaQuery(MEDIA_QUERIES.DESKTOP);

  return (
    <div className="flex min-h-dvh">
      {/* Sidebar — desktop only */}
      {isDesktop && <Sidebar />}

      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        {/* Top navbar */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 pb-20 md:px-6 lg:px-8 lg:pb-6">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>

        {/* Bottom navigation — mobile/tablet only */}
        {!isDesktop && <BottomNavigation />}
      </div>
    </div>
  );
}

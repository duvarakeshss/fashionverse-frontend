import { Link } from 'react-router';
import { Bell, Search, Menu, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/auth.context';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';

/**
 * Top navigation bar.
 * Desktop: Logo + search + notification bell + avatar dropdown.
 * Mobile: Menu button + logo + notifications.
 */
export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header
      className={cn(
        'border-border bg-background/80 sticky top-0 z-40 flex h-16 items-center justify-between border-b px-4 backdrop-blur-xl',
        'md:px-6 lg:px-8',
      )}
    >
      {/* Left section */}
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger */}
        <button
          className="text-muted hover:text-foreground p-2 transition-colors lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Logo — hidden on desktop (shown in sidebar) */}
        <Link
          to={ROUTES.DASHBOARD}
          className="text-foreground text-lg font-semibold tracking-tight lg:hidden"
        >
          FashionVerse
        </Link>
      </div>

      {/* Center — Search (desktop) */}
      <div className="hidden max-w-md flex-1 px-8 md:block">
        <div className="bg-surface border-border flex items-center gap-2 rounded-lg border px-3 py-2">
          <Search className="text-muted h-4 w-4" />
          <input
            type="text"
            placeholder="Search your closet..."
            className="bg-transparent text-foreground placeholder:text-muted w-full text-sm outline-none"
          />
          <kbd className="bg-surface-hover text-muted hidden rounded px-1.5 py-0.5 text-xs font-mono lg:inline-block">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Search button — mobile */}
        <button
          className="text-muted hover:text-foreground p-2 transition-colors md:hidden"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </button>

        {/* Notifications */}
        <Link
          to={ROUTES.NOTIFICATIONS}
          className="text-muted hover:text-foreground relative p-2 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {/* Notification badge */}
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-accent absolute right-1 top-1 h-2 w-2 rounded-full"
          />
        </Link>

        {/* Avatar */}
        <Link to={ROUTES.PROFILE} className="ml-1">
          <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium">
            {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
          </div>
        </Link>

        {/* Logout button */}
        <button
          onClick={logout}
          className="text-muted hover:text-foreground hover:bg-surface rounded-lg p-2 transition-all"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

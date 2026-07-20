import { NavLink, Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  Calendar,
  ShoppingBag,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  LogOut,
} from 'lucide-react';
import { useState } from 'react';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/auth.context';


interface SidebarLink {
  label: string;
  icon: React.ElementType;
  to: string;
}

const mainLinks: SidebarLink[] = [
  { label: 'Dashboard', icon: LayoutDashboard, to: ROUTES.DASHBOARD },
  { label: 'My Closet', icon: Shirt, to: ROUTES.CLOSET },
  { label: 'Outfits', icon: Sparkles, to: ROUTES.OUTFITS_TODAY },
  { label: 'Planner', icon: Calendar, to: ROUTES.PLANNER },
  { label: 'Shopping', icon: ShoppingBag, to: ROUTES.SHOPPING },
  { label: 'Analytics', icon: BarChart3, to: ROUTES.ANALYTICS },
];

const bottomLinks: SidebarLink[] = [
  { label: 'Settings', icon: Settings, to: ROUTES.SETTINGS },
  { label: 'Help', icon: HelpCircle, to: ROUTES.HELP },
];

/**
 * Collapsible sidebar for desktop navigation.
 * Expanded (280px): Icon + label.
 * Collapsed (72px): Icon only with tooltips.
 */
export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { logout } = useAuth();

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 72 : 280 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={cn(
        'border-border bg-background/50 sticky top-0 flex h-dvh flex-col border-r backdrop-blur-sm',
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4">
        {!isCollapsed && (
          <Link
            to={ROUTES.DASHBOARD}
            className="text-foreground text-lg font-bold tracking-tight"
          >
            FashionVerse
          </Link>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-muted hover:text-foreground hover:bg-surface rounded-lg p-2 transition-all"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft
            className={cn('h-4 w-4 transition-transform', isCollapsed && 'rotate-180')}
          />
        </button>
      </div>

      {/* Main navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
        {mainLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted hover:bg-surface hover:text-foreground',
                isCollapsed && 'justify-center px-2',
              )
            }
            title={isCollapsed ? link.label : undefined}
          >
            <link.icon className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span>{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom navigation */}
      <div className="border-border space-y-1 border-t px-3 py-4">
        {bottomLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-surface text-foreground'
                  : 'text-muted hover:bg-surface hover:text-foreground',
                isCollapsed && 'justify-center px-2',
              )
            }
            title={isCollapsed ? link.label : undefined}
          >
            <link.icon className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span>{link.label}</span>}
          </NavLink>
        ))}

        <button
          onClick={logout}
          className={cn(
            'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
            'text-muted hover:bg-surface hover:text-red-500 hover:text-foreground',
            isCollapsed && 'justify-center px-2',
          )}
          title={isCollapsed ? 'Log Out' : undefined}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!isCollapsed && <span>Log Out</span>}
        </button>
      </div>
    </motion.aside>
  );
}

import { NavLink } from 'react-router';
import { motion } from 'framer-motion';
import { LayoutDashboard, Shirt, Sparkles, Calendar, ShoppingBag } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';

interface BottomNavItem {
  label: string;
  icon: React.ElementType;
  to: string;
}

const navItems: BottomNavItem[] = [
  { label: 'Home', icon: LayoutDashboard, to: ROUTES.DASHBOARD },
  { label: 'Closet', icon: Shirt, to: ROUTES.CLOSET },
  { label: 'Outfits', icon: Sparkles, to: ROUTES.OUTFITS_TODAY },
  { label: 'Planner', icon: Calendar, to: ROUTES.PLANNER },
  { label: 'Shop', icon: ShoppingBag, to: ROUTES.SHOPPING },
];

/**
 * Bottom tab navigation for mobile and tablet.
 * 5 tabs with active indicator animation.
 * Fixed at the bottom of the viewport.
 */
export function BottomNavigation() {
  return (
    <nav
      className={cn(
        'border-border bg-background/90 fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl',
        'pb-[env(safe-area-inset-bottom)]',
      )}
      aria-label="Tab navigation"
    >
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'relative flex min-w-[3rem] flex-col items-center gap-0.5 rounded-lg px-3 py-2 text-xs transition-colors',
                isActive ? 'text-primary font-medium' : 'text-muted',
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <item.icon className="h-5 w-5" />
                  {isActive && (
                    <motion.div
                      layoutId="bottomNavIndicator"
                      className="bg-accent absolute -top-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </div>
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

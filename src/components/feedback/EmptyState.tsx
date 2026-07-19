import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Empty state component for screens with no data.
 * Features an animated entrance and optional CTA.
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn('flex flex-col items-center justify-center py-16 text-center', className)}
    >
      {icon && (
        <div className="text-muted mb-4 [&>svg]:h-16 [&>svg]:w-16 [&>svg]:stroke-1">
          {icon}
        </div>
      )}
      <h3 className="text-foreground mb-2 text-lg font-semibold">{title}</h3>
      {description && (
        <p className="text-muted mb-6 max-w-sm text-sm">{description}</p>
      )}
      {action && <div>{action}</div>}
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

/**
 * 404 Not Found page.
 */
export default function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <div className="text-muted/20 mb-4 text-9xl font-bold">404</div>
      <h1 className="text-foreground mb-2 text-2xl font-semibold">Page not found</h1>
      <p className="text-muted max-w-md text-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
    </motion.div>
  );
}

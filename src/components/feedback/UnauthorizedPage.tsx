import { motion } from 'framer-motion';
import { ShieldX } from 'lucide-react';

/**
 * 403 Unauthorized page.
 */
export default function UnauthorizedPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <div className="bg-error-muted mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full">
        <ShieldX className="text-error h-10 w-10" />
      </div>
      <h1 className="text-foreground mb-2 text-2xl font-semibold">Access Denied</h1>
      <p className="text-muted max-w-md text-sm">
        You don't have permission to access this page. Please contact support if you believe this is an error.
      </p>
    </motion.div>
  );
}

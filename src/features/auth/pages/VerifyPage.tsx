import { useLocation, useNavigate, Navigate } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { OTPInput } from '../components/OTPInput';
import { useVerify } from '../hooks/useVerify';
import { ROUTES } from '@/constants/routes';
import type { VerifyNavigationState } from '../types/auth.types';

/**
 * Email verification page.
 *
 * Requires navigation state from RegisterPage or LoginPage (email).
 * If accessed directly without state → redirects to login.
 *
 * Flow: Enter 6-digit code → auto-submit → verify → redirect to login.
 */
export default function VerifyPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as VerifyNavigationState | null;

  const verify = useVerify();

  // Guard: must have email from navigation state
  if (!state?.email) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  const handleCodeComplete = (code: string) => {
    verify.mutate({
      email: state.email,
      code,
    });
  };

  return (
    <div className="space-y-8">
      {/* Back button */}
      <motion.button
        type="button"
        onClick={() => navigate(ROUTES.LOGIN)}
        className="text-muted hover:text-foreground flex items-center gap-1 text-sm transition-colors"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to login
      </motion.button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1.0, 0.36, 1.0] }}
        className="space-y-3 text-center"
      >
        {/* Shield icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10"
        >
          <ShieldCheck className="h-8 w-8 text-accent" />
        </motion.div>

        <div className="space-y-1">
          <h1 className="text-foreground text-2xl font-bold tracking-tight">
            Verify your email
          </h1>
          <p className="text-muted text-sm">
            We sent a 6-digit code to{' '}
            <span className="text-foreground font-medium">
              {state.email}
            </span>
          </p>
        </div>
      </motion.div>

      {/* Code Input */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1.0, 0.36, 1.0] }}
      >
        <OTPInput
          onComplete={handleCodeComplete}
          error={verify.isError ? 'Invalid code. Please try again.' : undefined}
          disabled={verify.isPending}
        />
      </motion.div>

      {/* Loading state */}
      {verify.isPending && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="mx-auto h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          <p className="text-muted mt-2 text-sm">Verifying...</p>
        </motion.div>
      )}

      {/* Help text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <p className="text-muted text-xs">
          Didn&apos;t receive the code? Check your spam folder or{' '}
          <button
            type="button"
            onClick={() => navigate(ROUTES.REGISTER)}
            className="text-accent hover:underline"
          >
            register again
          </button>
        </p>
      </motion.div>
    </div>
  );
}

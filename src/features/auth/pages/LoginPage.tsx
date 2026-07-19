import { Link, useNavigate, useLocation } from 'react-router';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { LoginForm } from '../components/LoginForm';
import { useLogin } from '../hooks/useLogin';
import { ROUTES } from '@/constants/routes';
import type { LoginFormData } from '../schemas/auth.schemas';
import type { VerifyNavigationState } from '../types/auth.types';

/**
 * Login page — email + password authentication.
 *
 * Layout: AuthLayout provides split-screen (branding left, form right).
 * This component renders the form content in the right panel.
 *
 * Flow: Enter email + password → Login → Dashboard.
 * If 403 (unverified): redirects to verify page.
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useLogin();

  const handleSubmit = async (data: LoginFormData) => {
    login.mutate(data, {
      onError: (error: Error & { statusCode?: number }) => {
        // On 403 (unverified), redirect to verification page
        if (error.statusCode === 403) {
          const state: VerifyNavigationState = { email: data.email };
          navigate(ROUTES.VERIFY_EMAIL, { state });
        }
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1.0, 0.36, 1.0] }}
        className="space-y-3"
      >
        {/* Mobile logo (desktop logo in AuthLayout left panel) */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="bg-primary flex h-10 w-10 items-center justify-center rounded-xl">
            <Sparkles className="text-primary-foreground h-5 w-5" />
          </div>
          <span className="text-foreground text-xl font-bold tracking-tight">FashionVerse</span>
        </div>

        <div className="space-y-1">
          <h1 className="text-foreground text-2xl font-bold tracking-tight">
            Welcome back
          </h1>
          <p className="text-muted text-sm">
            Sign in to your AI personal stylist.
          </p>
        </div>
      </motion.div>

      {/* Login form */}
      <LoginForm onSubmit={handleSubmit} isLoading={login.isPending} />

      {/* Register link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <p className="text-muted text-sm">
          Don&apos;t have an account?{' '}
          <Link
            to={ROUTES.REGISTER}
            className="text-accent hover:text-accent-hover font-medium transition-colors"
          >
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

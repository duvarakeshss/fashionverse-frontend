import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { RegisterForm } from '../components/RegisterForm';
import { useRegister } from '../hooks/useRegister';
import { ROUTES } from '@/constants/routes';
import type { RegisterFormData } from '../schemas/auth.schemas';

/**
 * Registration page — name + email + password.
 *
 * Layout: AuthLayout provides split-screen (branding left, form right).
 *
 * Flow: Fill form → Register → Verify email → Login.
 */
export default function RegisterPage() {
  const register = useRegister();

  const handleSubmit = (data: RegisterFormData) => {
    register.mutate(data);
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
        {/* Mobile logo */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="bg-primary flex h-10 w-10 items-center justify-center rounded-xl">
            <Sparkles className="text-primary-foreground h-5 w-5" />
          </div>
          <span className="text-foreground text-xl font-bold tracking-tight">FashionVerse</span>
        </div>

        <div className="space-y-1">
          <h1 className="text-foreground text-2xl font-bold tracking-tight">
            Create your account
          </h1>
          <p className="text-muted text-sm">
            Get started with your AI personal stylist.
          </p>
        </div>
      </motion.div>

      {/* Register form */}
      <RegisterForm onSubmit={handleSubmit} isLoading={register.isPending} />

      {/* Login link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <p className="text-muted text-sm">
          Already have an account?{' '}
          <Link
            to={ROUTES.LOGIN}
            className="text-accent hover:text-accent-hover font-medium transition-colors"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

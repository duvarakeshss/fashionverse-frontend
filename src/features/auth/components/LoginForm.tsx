import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Lock } from 'lucide-react';
import { loginSchema, type LoginFormData } from '../schemas/auth.schemas';
import { Input } from '@/components/ui/Input';
import { MotionButton } from '@/components/ui/Button';

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void;
  isLoading?: boolean;
}

const formItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: [0.22, 1.0, 0.36, 1.0],
    },
  }),
};

/**
 * Login form with email and password inputs.
 * Validates via Zod, animated field entry.
 */
export function LoginForm({ onSubmit, isLoading }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Email */}
      <motion.div custom={0} variants={formItemVariants} initial="hidden" animate="visible">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          leftIcon={<Mail className="h-4 w-4" />}
          {...register('email')}
        />
      </motion.div>

      {/* Password */}
      <motion.div custom={1} variants={formItemVariants} initial="hidden" animate="visible">
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          leftIcon={<Lock className="h-4 w-4" />}
          {...register('password')}
        />
      </motion.div>

      {/* Submit */}
      <motion.div custom={2} variants={formItemVariants} initial="hidden" animate="visible">
        <MotionButton
          type="submit"
          size="lg"
          isLoading={isLoading}
          className="w-full"
        >
          Sign In
          {!isLoading && <ArrowRight className="ml-1 h-4 w-4" />}
        </MotionButton>
      </motion.div>
    </form>
  );
}

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { ArrowRight, User, Mail, Lock } from 'lucide-react';
import { registerSchema, type RegisterFormData } from '../schemas/auth.schemas';
import { Input } from '@/components/ui/Input';
import { MotionButton } from '@/components/ui/Button';

interface RegisterFormProps {
  onSubmit: (data: RegisterFormData) => void;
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
 * Registration form with name, email, and password inputs.
 * Validates via Zod, animated field entry.
 */
export function RegisterForm({ onSubmit, isLoading }: RegisterFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Name */}
      <motion.div custom={0} variants={formItemVariants} initial="hidden" animate="visible">
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          autoComplete="name"
          error={errors.name?.message}
          leftIcon={<User className="h-4 w-4" />}
          {...register('name')}
        />
      </motion.div>

      {/* Email */}
      <motion.div custom={1} variants={formItemVariants} initial="hidden" animate="visible">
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
      <motion.div custom={2} variants={formItemVariants} initial="hidden" animate="visible">
        <Input
          label="Password"
          type="password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          error={errors.password?.message}
          leftIcon={<Lock className="h-4 w-4" />}
          {...register('password')}
        />
      </motion.div>

      {/* Submit */}
      <motion.div custom={3} variants={formItemVariants} initial="hidden" animate="visible">
        <MotionButton
          type="submit"
          size="lg"
          isLoading={isLoading}
          className="w-full"
        >
          Create Account
          {!isLoading && <ArrowRight className="ml-1 h-4 w-4" />}
        </MotionButton>
      </motion.div>

      {/* Terms */}
      <motion.p
        custom={4}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="text-muted text-center text-xs leading-relaxed"
      >
        By creating an account, you agree to our{' '}
        <button type="button" className="text-accent hover:underline">
          Terms of Service
        </button>{' '}
        and{' '}
        <button type="button" className="text-accent hover:underline">
          Privacy Policy
        </button>
      </motion.p>
    </form>
  );
}

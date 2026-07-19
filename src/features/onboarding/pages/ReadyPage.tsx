import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { useOnboarding } from '@/contexts/onboarding.context';
import { useSubmitOnboarding } from '../hooks/useOnboarding';
import { MotionButton } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { headlineVariants, subheadVariants, spotlightVariants } from '@/animations/variants/onboarding.variants';

/**
 * Screen 7: The Reveal
 * The emotional climax — AI stylist is now "built."
 * Calls ONBOARDING.SUBMIT, shows cinematic reveal.
 */
export default function ReadyPage() {
  const { data, markStepComplete } = useOnboarding();
  const navigate = useNavigate();
  const submitMutation = useSubmitOnboarding();

  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');

  // Generate dynamic supporting copy based on user's data completeness
  const supportingCopy = useMemo(() => {
    const hasWardrobe = data.wardrobeItems.length > 0;
    const hasPreferences = data.palettes.length > 0 || data.occasions.length > 0;
    const itemCount = data.wardrobeItems.length;

    if (hasWardrobe && hasPreferences) {
      return `We know your palette. We know your world. We've studied ${itemCount} ${
        itemCount === 1 ? 'piece' : 'pieces'
      } from your wardrobe. Starting now, every suggestion is built around the way you dress — not trends, not algorithms, not what's popular. You.`;
    }

    if (hasWardrobe) {
      return `We've already analyzed ${itemCount} ${
        itemCount === 1 ? 'piece' : 'pieces'
      } from your wardrobe. Your AI stylist is learning your patterns. The more you use it, the smarter it gets.`;
    }

    return "Your AI stylist is live — and learning. Every piece you add, every outfit you save, every look you reject teaches it more about you. The best is ahead.";
  }, [data]);

  // Submit on mount with artificial 2.5s gravitas delay
  useEffect(() => {
    const timer = setTimeout(() => {
      submitMutation.mutate(
        { data, step: 6 },
        {
          onSuccess: () => {
            markStepComplete(6);
            setPhase('ready');
          },
          onError: () => setPhase('error'),
        },
      );
    }, 2500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenCloset = () => {
    navigate(ROUTES.DASHBOARD, { replace: true });
  };

  const handleRetry = () => {
    setPhase('loading');
    submitMutation.mutate(
      { data, step: 6 },
      {
        onSuccess: () => {
          markStepComplete(6);
          setPhase('ready');
        },
        onError: () => setPhase('error'),
      },
    );
  };

  // Floating particles
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        left: `${10 + Math.random() * 80}%`,
        delay: Math.random() * 4,
        duration: 6 + Math.random() * 4,
        size: 1.5 + Math.random() * 1.5,
      })),
    [],
  );

  return (
    <div className="ready-screen">
      {/* Spotlight */}
      <motion.div
        className="ready-screen__spotlight"
        variants={spotlightVariants}
        initial="hidden"
        animate="visible"
      />

      {/* Particles */}
      <div className="ready-screen__particles">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="ready-screen__particle"
            style={{ left: p.left, bottom: '-5%', width: p.size, height: p.size }}
            animate={{ y: [0, -600], opacity: [0, 0.4, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Loading phase */}
      {phase === 'loading' && (
        <div className="relative z-10 flex flex-col items-center">
          {/* Elegant progress ring */}
          <motion.div
            className="mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40">
              <circle
                cx="20" cy="20" r="16"
                fill="none"
                stroke="hsl(38 30% 25%)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="20" cy="20" r="16"
                fill="none"
                stroke="hsl(38 60% 62%)"
                strokeWidth="1.5"
                strokeDasharray="100.53"
                strokeDashoffset="75.4"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'hsl(40 15% 88%)' }}
          >
            Building your stylist...
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-4 text-center text-sm"
            style={{ color: 'hsl(40 10% 42%)' }}
          >
            Connecting patterns. Learning preferences. Preparing your first look.
          </motion.p>
        </div>
      )}

      {/* Ready phase */}
      {phase === 'ready' && (
        <div className="relative z-10 flex flex-col items-center">
          <motion.h1
            variants={headlineVariants}
            initial="hidden"
            animate="visible"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'hsl(40 15% 94%)' }}
          >
            Your stylist is ready.
          </motion.h1>

          <motion.p
            variants={subheadVariants}
            initial="hidden"
            animate="visible"
            className="mt-5 max-w-md text-center text-sm leading-relaxed"
            style={{ color: 'hsl(40 10% 50%)' }}
          >
            {supportingCopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1.0, 0.36, 1.0] }}
            className="mt-10 flex flex-col items-center gap-3"
          >
            <MotionButton
              variant="default"
              size="lg"
              onClick={handleOpenCloset}
              className="px-10"
              aria-label="Open your closet and start using FashionVerse"
            >
              Open my closet →
            </MotionButton>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="text-xs"
              style={{ color: 'hsl(40 10% 35%)' }}
            >
              Your AI gets smarter every day.
            </motion.p>
          </motion.div>
        </div>
      )}

      {/* Error phase */}
      {phase === 'error' && (
        <div className="relative z-10 flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'hsl(40 15% 88%)' }}
          >
            We hit a snag.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-center text-sm"
            style={{ color: 'hsl(40 10% 45%)' }}
          >
            Your preferences are safe — let's try that again.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <MotionButton variant="default" size="lg" onClick={handleRetry}>
              Try again
            </MotionButton>
          </motion.div>
        </div>
      )}
    </div>
  );
}

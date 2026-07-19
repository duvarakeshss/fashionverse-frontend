import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useOnboarding } from '@/contexts/onboarding.context';
import { MotionButton } from '@/components/ui/Button';
import { headlineVariants, subheadVariants } from '@/animations/variants/onboarding.variants';

/**
 * Screen 1: The Arrival
 * Emotional contract — no data collected.
 * The user should feel that something meaningful is about to begin.
 */
export default function WelcomePage() {
  const { nextStep, markStepComplete } = useOnboarding();

  const handleBegin = () => {
    markStepComplete(0);
    nextStep();
  };

  return (
    <div className="welcome-screen">
      {/* Logo mark */}
      <motion.div
        className="welcome-screen__logo"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1.0, 0.36, 1.0] }}
      >
        <Sparkles size={24} />
      </motion.div>

      {/* Headline */}
      <motion.h1
        variants={headlineVariants}
        initial="hidden"
        animate="visible"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: 'hsl(40 15% 92%)' }}
      >
        Your style. Understood.
      </motion.h1>

      {/* Supporting copy */}
      <motion.p
        variants={subheadVariants}
        initial="hidden"
        animate="visible"
        className="mt-5 max-w-sm text-sm leading-relaxed"
        style={{ color: 'hsl(40 10% 50%)' }}
      >
        In the next two minutes, we'll learn how you dress, what you love, and what you
        want to feel when you walk out the door.
        <br /><br />
        Then we'll build you something no one else has — an AI stylist that thinks like you.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5, ease: [0.22, 1.0, 0.36, 1.0] }}
        className="mt-10"
      >
        <MotionButton
          variant="default"
          size="lg"
          onClick={handleBegin}
          aria-label="Begin setting up your AI stylist"
          className="px-10"
        >
          Let's begin →
        </MotionButton>
      </motion.div>
    </div>
  );
}

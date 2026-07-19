import { motion } from 'framer-motion';
import { splashContainerVariants, splashLetterVariants } from '@/animations/variants/splash.variants';

/**
 * Full-screen loading screen with animated brand name.
 * Used as Suspense fallback and during session hydration.
 */
export function LoadingScreen() {
  const letters = 'FashionVerse'.split('');

  return (
    <div className="bg-background fixed inset-0 z-50 flex items-center justify-center">
      <motion.div
        variants={splashContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            variants={splashLetterVariants}
            className="text-primary text-4xl font-bold tracking-tight md:text-5xl"
            style={{ display: 'inline-block' }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>

      {/* Subtle loading indicator */}
      <motion.div
        className="bg-accent/30 absolute bottom-20 h-0.5 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: '120px' }}
        transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1], repeat: Infinity }}
      />
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOnboarding } from '@/contexts/onboarding.context';
import { PaletteCard } from '../components/PaletteCard';
import { OnboardingActions } from '../components/OnboardingActions';
import {
  headlineVariants,
  subheadVariants,
  staggerContainerVariants,
} from '@/animations/variants/onboarding.variants';
import { PALETTE_OPTIONS, MAX_PALETTES } from '../types/onboarding.types';

/**
 * Screen 3: Your Palette
 * Color sensibility — the first screen that feels like actual styling.
 */
export default function PalettePage() {
  const { data, updateData, nextStep, markStepComplete } = useOnboarding();

  const [selected, setSelected] = useState<string[]>(data.palettes);

  const toggle = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id);
      if (prev.length >= MAX_PALETTES) return prev;
      return [...prev, id];
    });
  };

  const helperText =
    selected.length === 0
      ? null
      : selected.length < MAX_PALETTES
        ? `You can choose up to ${MAX_PALETTES}.`
        : 'Perfect. That\'s a strong palette.';

  const buttonLabel =
    selected.length >= MAX_PALETTES ? 'Beautiful choices →' : 'These feel right →';

  const handleContinue = () => {
    updateData({ palettes: selected });
    markStepComplete(2);
    nextStep();
  };

  const handleSkip = () => {
    markStepComplete(2);
    nextStep();
  };

  return (
    <div>
      {/* Headline */}
      <motion.h1
        variants={headlineVariants}
        initial="hidden"
        animate="visible"
        className="text-2xl font-bold tracking-tight sm:text-3xl"
        style={{ color: 'hsl(40 15% 92%)' }}
      >
        What does your wardrobe sound like?
      </motion.h1>

      <motion.p
        variants={subheadVariants}
        initial="hidden"
        animate="visible"
        className="mt-3 text-sm leading-relaxed"
        style={{ color: 'hsl(40 10% 50%)' }}
      >
        If your closet had a mood, what would it be? Pick the palettes that feel like
        you. We'll use these to curate outfits that match your instincts.
      </motion.p>

      {/* Palette grid */}
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {PALETTE_OPTIONS.map((palette) => (
          <PaletteCard
            key={palette.id}
            palette={palette}
            isSelected={selected.includes(palette.id)}
            onClick={() => toggle(palette.id)}
          />
        ))}
      </motion.div>

      {/* Helper text */}
      <AnimatePresence mode="wait">
        {helperText && (
          <motion.p
            key={helperText}
            className="onboarding-helper mt-4"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {helperText}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Actions */}
      <OnboardingActions
        primaryLabel={buttonLabel}
        skipLabel="I'll let the AI figure it out"
        onPrimary={handleContinue}
        onSkip={handleSkip}
      />
    </div>
  );
}

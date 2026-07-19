import { useState } from 'react';
import { motion } from 'framer-motion';
import { useOnboarding } from '@/contexts/onboarding.context';
import { SelectionPill } from '../components/SelectionPill';
import { OnboardingActions } from '../components/OnboardingActions';
import {
  headlineVariants,
  subheadVariants,
  staggerContainerVariants,
} from '@/animations/variants/onboarding.variants';
import {
  OCCASION_OPTIONS,
  CLIMATE_OPTIONS,
  GOAL_OPTIONS,
  MAX_GOALS,
} from '../types/onboarding.types';

/**
 * Screen 4: Your World
 * Occasions, climate, goals — the moments the user dresses for.
 */
export default function LifestylePage() {
  const { data, updateData, nextStep, markStepComplete } = useOnboarding();

  const [occasions, setOccasions] = useState<string[]>(data.occasions);
  const [climate, setClimate] = useState<string | undefined>(data.climate);
  const [goals, setGoals] = useState<string[]>(data.goals);

  const toggleOccasion = (value: string) => {
    setOccasions((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const toggleGoal = (value: string) => {
    setGoals((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (prev.length >= MAX_GOALS) return prev;
      return [...prev, value];
    });
  };

  const handleContinue = () => {
    updateData({ occasions, climate, goals });
    markStepComplete(3);
    nextStep();
  };

  const handleSkip = () => {
    markStepComplete(3);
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
        What are you dressing for?
      </motion.h1>

      <motion.p
        variants={subheadVariants}
        initial="hidden"
        animate="visible"
        className="mt-3 text-sm leading-relaxed"
        style={{ color: 'hsl(40 10% 50%)' }}
      >
        Your life isn't one thing. Tell us the moments that matter, and we'll make
        sure you're ready for every one of them.
      </motion.p>

      {/* Occasions */}
      <div className="mt-8">
        <p className="onboarding-section__label">My week usually includes</p>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-2"
        >
          {OCCASION_OPTIONS.map((opt) => (
            <SelectionPill
              key={opt.value}
              label={opt.label}
              emoji={opt.emoji}
              isSelected={occasions.includes(opt.value)}
              onClick={() => toggleOccasion(opt.value)}
            />
          ))}
        </motion.div>
        <p className="onboarding-helper">Pick all that apply — the more we know, the smarter we get.</p>
      </div>

      {/* Climate */}
      <motion.div
        className="mt-7"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <p className="onboarding-section__label">Where I live, it's mostly</p>
        <div className="flex flex-wrap gap-2">
          {CLIMATE_OPTIONS.map((opt) => (
            <SelectionPill
              key={opt.value}
              label={opt.label}
              isSelected={climate === opt.value}
              isDimmed={climate !== undefined && climate !== opt.value}
              onClick={() => setClimate(climate === opt.value ? undefined : opt.value)}
            />
          ))}
        </div>
        <p className="onboarding-helper">This helps us recommend the right fabrics and layers.</p>
      </motion.div>

      {/* Goals */}
      <motion.div
        className="mt-7"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <p className="onboarding-section__label">Right now, I want to</p>
        <div className="flex flex-wrap gap-2">
          {GOAL_OPTIONS.map((opt) => (
            <SelectionPill
              key={opt.value}
              label={opt.label}
              isSelected={goals.includes(opt.value)}
              onClick={() => toggleGoal(opt.value)}
            />
          ))}
        </div>
        <p className="onboarding-helper">Choose up to two — we'll shape your experience around these.</p>
      </motion.div>

      {/* Actions */}
      <OnboardingActions
        primaryLabel="Now we're getting somewhere →"
        skipLabel="I'll explore this later"
        onPrimary={handleContinue}
        onSkip={handleSkip}
      />
    </div>
  );
}

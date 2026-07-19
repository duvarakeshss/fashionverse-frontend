import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOnboarding } from '@/contexts/onboarding.context';
import { SelectionPill } from '../components/SelectionPill';
import { OnboardingActions } from '../components/OnboardingActions';
import {
  headlineVariants,
  subheadVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/animations/variants/onboarding.variants';
import { BUDGET_TIERS, BRAND_OPTIONS, MAX_BRANDS } from '../types/onboarding.types';

/**
 * Screen 5: Your Standards
 * Budget tier and brand affinity — the signals that separate "nice" from "exactly me."
 */
export default function StandardsPage() {
  const { data, updateData, nextStep, markStepComplete } = useOnboarding();

  const [budgetTier, setBudgetTier] = useState<string | undefined>(data.budgetTier);
  const [brands, setBrands] = useState<string[]>(data.brands);

  const toggleBrand = (brand: string) => {
    setBrands((prev) => {
      if (prev.includes(brand)) return prev.filter((b) => b !== brand);
      if (prev.length >= MAX_BRANDS) return prev;
      return [...prev, brand];
    });
  };

  const brandFeedback =
    brands.length >= 3 ? 'Great taste. We see a pattern forming.' : null;

  const handleContinue = () => {
    updateData({ budgetTier, brands });
    markStepComplete(4);
    nextStep();
  };

  const handleSkip = () => {
    markStepComplete(4);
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
        What does "well-dressed" mean to you?
      </motion.h1>

      <motion.p
        variants={subheadVariants}
        initial="hidden"
        animate="visible"
        className="mt-3 text-sm leading-relaxed"
        style={{ color: 'hsl(40 10% 50%)' }}
      >
        There's no wrong answer. Some people live in Zara. Some people save for Acne Studios.
        Some mix both. We just need to know your comfort zone.
      </motion.p>

      {/* Budget */}
      <div className="mt-8">
        <p className="onboarding-section__label">For a single clothing piece, I'm comfortable spending</p>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {BUDGET_TIERS.map((tier) => (
            <motion.button
              key={tier.id}
              type="button"
              variants={staggerItemVariants}
              onClick={() => setBudgetTier(budgetTier === tier.id ? undefined : tier.id)}
              className={`budget-tier ${budgetTier === tier.id ? 'budget-tier--selected' : ''}`}
              aria-pressed={budgetTier === tier.id}
              aria-label={`${tier.range} — ${tier.vibe}`}
            >
              <span className="budget-tier__range">{tier.range}</span>
              <span className="budget-tier__vibe">{tier.vibe}</span>
            </motion.button>
          ))}
        </motion.div>
        <p className="onboarding-helper">
          This isn't a commitment. We use it to filter recommendations — not to judge.
        </p>
      </div>

      {/* Brands */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <p className="onboarding-section__label">Brands I'd wear</p>
        <div className="flex flex-wrap gap-2">
          {BRAND_OPTIONS.map((brand) => (
            <SelectionPill
              key={brand}
              label={brand}
              isSelected={brands.includes(brand)}
              onClick={() => toggleBrand(brand)}
            />
          ))}
        </div>
        <p className="onboarding-helper">
          Pick a few that resonate. We'll learn the rest from your wardrobe.
        </p>

        {/* Dynamic feedback */}
        <AnimatePresence>
          {brandFeedback && (
            <motion.p
              className="onboarding-feedback"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {brandFeedback}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Actions */}
      <OnboardingActions
        primaryLabel="Almost there →"
        skipLabel="The AI will learn as I go"
        onPrimary={handleContinue}
        onSkip={handleSkip}
      />
    </div>
  );
}

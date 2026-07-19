import { useState } from 'react';
import { motion } from 'framer-motion';
import { useOnboarding } from '@/contexts/onboarding.context';
import { SelectionPill } from '../components/SelectionPill';
import { OnboardingActions } from '../components/OnboardingActions';
import { Input } from '@/components/ui/Input';
import {
  headlineVariants,
  subheadVariants,
  staggerContainerVariants,
} from '@/animations/variants/onboarding.variants';
import {
  GENDER_OPTIONS,
  BODY_SHAPE_OPTIONS,
  type Gender,
  type BodyShape,
} from '../types/onboarding.types';

/**
 * Screen 2: Your Identity
 * Collects gender, height, body shape — framed as the stylist learning your silhouette.
 */
export default function IdentityPage() {
  const { data, updateData, nextStep, markStepComplete } = useOnboarding();

  const [gender, setGender] = useState<Gender | undefined>(data.gender);
  const [height, setHeight] = useState(data.height ?? '');
  const [bodyShape, setBodyShape] = useState<BodyShape | undefined>(data.bodyShape);
  const [heightError, setHeightError] = useState('');

  const validateHeight = (val: string): boolean => {
    if (!val.trim()) return true;
    const valid = /^(\d{2,3}\s*cm?|[3-7]'(\d{1,2})"?)$/.test(val.trim());
    if (!valid) setHeightError("Hmm, that doesn't look right. Try something like 170 cm or 5'8\".");
    else setHeightError('');
    return valid;
  };

  const handleContinue = () => {
    if (!validateHeight(height)) return;
    updateData({ gender, height: height.trim() || undefined, bodyShape });
    markStepComplete(1);
    nextStep();
  };

  const handleSkip = () => {
    markStepComplete(1);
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
        Every great stylist starts here.
      </motion.h1>

      <motion.p
        variants={subheadVariants}
        initial="hidden"
        animate="visible"
        className="mt-3 text-sm leading-relaxed"
        style={{ color: 'hsl(40 10% 50%)' }}
      >
        How you're built shapes how we style you. We use this to recommend fits,
        proportions, and silhouettes that actually work for your body.
      </motion.p>

      {/* Gender */}
      <div className="mt-8">
        <p className="onboarding-section__label">I shop primarily for</p>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-2"
        >
          {GENDER_OPTIONS.map((opt) => (
            <SelectionPill
              key={opt.value}
              label={opt.label}
              isSelected={gender === opt.value}
              isDimmed={gender !== undefined && gender !== opt.value}
              onClick={() => setGender(gender === opt.value ? undefined : opt.value)}
            />
          ))}
        </motion.div>
      </div>

      {/* Height */}
      <motion.div
        className="mt-7"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <Input
          placeholder="Your height (optional)"
          value={height}
          onChange={(e) => {
            setHeight(e.target.value);
            if (heightError) validateHeight(e.target.value);
          }}
          onBlur={() => validateHeight(height)}
          error={heightError}
          hint="We use this for fit recommendations, never for anything else."
          className="bg-[hsl(0,0%,7%)] border-[hsl(0,0%,18%)] text-[hsl(40,10%,80%)] placeholder:text-[hsl(40,10%,30%)]"
        />
      </motion.div>

      {/* Body shape */}
      <div className="mt-7">
        <p className="onboarding-section__label">If you had to describe your build</p>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-2"
        >
          {BODY_SHAPE_OPTIONS.map((opt) => (
            <SelectionPill
              key={opt.value}
              label={opt.label}
              isSelected={bodyShape === opt.value}
              isDimmed={bodyShape !== undefined && bodyShape !== opt.value}
              onClick={() => setBodyShape(bodyShape === opt.value ? undefined : opt.value)}
            />
          ))}
        </motion.div>
        <p className="onboarding-helper">There's no wrong answer. This helps us suggest the right cuts.</p>
      </div>

      {/* Actions */}
      <OnboardingActions
        primaryLabel="That's me →"
        skipLabel="Skip for now — you can always add this later"
        onPrimary={handleContinue}
        onSkip={handleSkip}
      />
    </div>
  );
}

import { motion } from 'framer-motion';
import { useOnboarding } from '@/contexts/onboarding.context';
import { ONBOARDING_TOTAL_STEPS } from '../types/onboarding.types';

/**
 * ProgressDots — minimal warm-gold dots showing onboarding progress.
 * No numbers. No labels. Just rhythm.
 */
export function ProgressDots() {
  const { currentStep, completedSteps } = useOnboarding();

  return (
    <div className="progress-dots" role="progressbar" aria-valuenow={currentStep + 1} aria-valuemax={ONBOARDING_TOTAL_STEPS}>
      {Array.from({ length: ONBOARDING_TOTAL_STEPS }, (_, i) => {
        const isCurrent = i === currentStep;
        const isCompleted = completedSteps.includes(i);

        return (
          <motion.div
            key={i}
            className={`progress-dots__dot ${
              isCurrent
                ? 'progress-dots__dot--current'
                : isCompleted
                  ? 'progress-dots__dot--filled'
                  : ''
            }`}
            animate={
              isCurrent
                ? { scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }
                : {}
            }
            transition={
              isCurrent
                ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                : {}
            }
            aria-label={`Step ${i + 1}${isCurrent ? ', current' : isCompleted ? ', completed' : ''}`}
          />
        );
      })}
    </div>
  );
}

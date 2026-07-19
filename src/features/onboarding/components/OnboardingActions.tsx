import { motion } from 'framer-motion';
import { MotionButton } from '@/components/ui/Button';

interface OnboardingActionsProps {
  primaryLabel: string;
  skipLabel?: string;
  onPrimary: () => void;
  onSkip?: () => void;
  isDisabled?: boolean;
  isLoading?: boolean;
}

/**
 * OnboardingActions — bottom action bar with premium primary button and subtle skip link.
 * Consistent placement across all onboarding screens.
 */
export function OnboardingActions({
  primaryLabel,
  skipLabel,
  onPrimary,
  onSkip,
  isDisabled = false,
  isLoading = false,
}: OnboardingActionsProps) {
  return (
    <div className="onboarding-actions">
      <MotionButton
        variant="default"
        size="lg"
        onClick={onPrimary}
        disabled={isDisabled}
        isLoading={isLoading}
        className="onboarding-actions__primary"
        aria-label={primaryLabel}
      >
        {primaryLabel}
      </MotionButton>

      {skipLabel && onSkip && (
        <motion.button
          type="button"
          className="onboarding-actions__skip"
          onClick={onSkip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          aria-label={skipLabel}
        >
          {skipLabel}
        </motion.button>
      )}
    </div>
  );
}

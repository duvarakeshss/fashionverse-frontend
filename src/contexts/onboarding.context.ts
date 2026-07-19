import { createContext, useContext } from 'react';
import type { OnboardingData } from '@/features/onboarding/types/onboarding.types';

/**
 * Onboarding context — holds accumulated form data and step navigation.
 * Provided by the OnboardingLayout, consumed by all onboarding pages.
 */
export interface OnboardingContextValue {
  /** Zero-indexed current step. */
  currentStep: number;
  totalSteps: number;
  completedSteps: number[];

  /** Accumulated form data across all steps. */
  data: OnboardingData;
  /** Merge partial data into accumulated state. */
  updateData: (partial: Partial<OnboardingData>) => void;

  /** Navigation. */
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  isStepComplete: (step: number) => boolean;
  markStepComplete: (step: number) => void;
}

export const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function useOnboarding(): OnboardingContextValue {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}

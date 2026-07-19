import { useState, useCallback, useEffect, useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { OnboardingContext } from '@/contexts/onboarding.context';
import { ProgressDots } from '@/features/onboarding/components/ProgressDots';
import { useSaveProgress, useOnboardingProgress } from '@/features/onboarding/hooks/useOnboarding';
import { onboardingPageVariants } from '@/animations/variants/onboarding.variants';
import { ONBOARDING_STEPS, ROUTES } from '@/constants/routes';
import {
  EMPTY_ONBOARDING_DATA,
  ONBOARDING_TOTAL_STEPS,
  type OnboardingData,
} from '@/features/onboarding/types/onboarding.types';
import '@/features/onboarding/components/onboarding.css';

/**
 * Onboarding layout — premium full-screen dark experience.
 * Provides OnboardingContext to all child pages.
 * Warm boutique lighting, animated transitions, autosave on step changes.
 */
export function OnboardingLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const saveProgressMutation = useSaveProgress();
  const progressQuery = useOnboardingProgress();

  /* ─── State ─── */
  const [data, setData] = useState<OnboardingData>(EMPTY_ONBOARDING_DATA);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  /* ─── Hydrate from saved progress on mount ─── */
  useEffect(() => {
    if (progressQuery.data) {
      const saved = progressQuery.data;
      if (saved.data) {
        setData((prev) => ({ ...prev, ...saved.data }));
      }
    }
  }, [progressQuery.data]);

  /* Derive current step from URL */
  const currentStep = useMemo(() => {
    const idx = ONBOARDING_STEPS.indexOf(location.pathname as typeof ONBOARDING_STEPS[number]);
    return idx >= 0 ? idx : 0;
  }, [location.pathname]);

  /* ─── Navigation ─── */
  const goToStep = useCallback(
    (step: number) => {
      const clamped = Math.max(0, Math.min(step, ONBOARDING_TOTAL_STEPS - 1));
      navigate(ONBOARDING_STEPS[clamped]);
    },
    [navigate],
  );

  const nextStep = useCallback(() => {
    if (currentStep < ONBOARDING_TOTAL_STEPS - 1) {
      goToStep(currentStep + 1);
    }
  }, [currentStep, goToStep]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      goToStep(currentStep - 1);
    }
  }, [currentStep, goToStep]);

  const isStepComplete = useCallback(
    (step: number) => completedSteps.includes(step),
    [completedSteps],
  );

  const markStepComplete = useCallback((step: number) => {
    setCompletedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
  }, []);

  const updateData = useCallback((partial: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  }, []);

  /* ─── Autosave on step transitions ─── */
  useEffect(() => {
    if (currentStep > 0 && currentStep < ONBOARDING_TOTAL_STEPS - 1) {
      saveProgressMutation.mutate({ data, step: currentStep });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  /* ─── Context value ─── */
  const contextValue = useMemo(
    () => ({
      currentStep,
      totalSteps: ONBOARDING_TOTAL_STEPS,
      completedSteps,
      data,
      updateData,
      goToStep,
      nextStep,
      prevStep,
      isStepComplete,
      markStepComplete,
    }),
    [currentStep, completedSteps, data, updateData, goToStep, nextStep, prevStep, isStepComplete, markStepComplete],
  );

  return (
    <OnboardingContext.Provider value={contextValue}>
      <div className="onboarding-layout">
        {/* Warm ambient light */}
        <div className="onboarding-layout__ambient" />

        {/* Header */}
        <header className="onboarding-layout__header">
          <span className="onboarding-layout__wordmark">FashionVerse</span>
          <ProgressDots />
        </header>

        {/* Animated page content */}
        <main className="onboarding-layout__content">
          <div className="onboarding-layout__inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                variants={onboardingPageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </OnboardingContext.Provider>
  );
}

import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useOnboarding } from '@/contexts/onboarding.context';
import { UploadZone } from '../components/UploadZone';
import { OnboardingActions } from '../components/OnboardingActions';
import { useUploadWardrobeItem } from '../hooks/useOnboarding';
import { headlineVariants, subheadVariants } from '@/animations/variants/onboarding.variants';
import type { WardrobeUploadItem } from '../types/onboarding.types';

/**
 * Screen 6: Your First Pieces
 * The user introduces their wardrobe — from conversation to action.
 */
export default function WardrobeUploadPage() {
  const { data, updateData, nextStep, markStepComplete } = useOnboarding();
  const uploadMutation = useUploadWardrobeItem();

  const items = data.wardrobeItems;

  const handleFilesSelected = useCallback(
    (files: File[]) => {
      const newItems: WardrobeUploadItem[] = files.map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        status: 'uploading' as const,
      }));

      const updated = [...items, ...newItems];
      updateData({ wardrobeItems: updated });

      // Upload each file to the backend
      newItems.forEach((item) => {
        uploadMutation.mutate(item.file, {
          onSuccess: () => {
            updateData({
              wardrobeItems: updated.map((w) =>
                w.id === item.id ? { ...w, status: 'done' as const } : w,
              ),
            });
          },
          onError: () => {
            updateData({
              wardrobeItems: updated.map((w) =>
                w.id === item.id ? { ...w, status: 'error' as const } : w,
              ),
            });
          },
        });
      });
    },
    [items, updateData, uploadMutation],
  );

  const handleRemove = useCallback(
    (id: string) => {
      const item = items.find((w) => w.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      updateData({ wardrobeItems: items.filter((w) => w.id !== id) });
    },
    [items, updateData],
  );

  const handleContinue = () => {
    markStepComplete(5);
    nextStep();
  };

  const handleSkip = () => {
    markStepComplete(5);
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
        Introduce us to your wardrobe.
      </motion.h1>

      <motion.p
        variants={subheadVariants}
        initial="hidden"
        animate="visible"
        className="mt-3 text-sm leading-relaxed"
        style={{ color: 'hsl(40 10% 50%)' }}
      >
        Snap a few pieces you wear all the time. Even five items give our AI enough
        to start making connections.
        <br /><br />
        Don't worry about organizing. Just open your closet and shoot.
      </motion.p>

      {/* Upload zone */}
      <motion.div
        className="mt-7"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        <UploadZone
          items={items}
          onFilesSelected={handleFilesSelected}
          onRemove={handleRemove}
        />
      </motion.div>

      {/* Autosave hint — appears once after 2nd upload */}
      {items.length >= 2 && items.length <= 3 && (
        <motion.div
          className="autosave-badge mt-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="autosave-badge__dot" />
          Your wardrobe is saved automatically.
        </motion.div>
      )}

      {/* Actions */}
      <OnboardingActions
        primaryLabel="Build my stylist →"
        skipLabel="I'll add clothes later — let's see what the AI can do"
        onPrimary={handleContinue}
        onSkip={handleSkip}
      />
    </div>
  );
}

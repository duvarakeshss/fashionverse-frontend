import { z } from 'zod';

/* ═══════════════════════════════════════════════════════════════
   ONBOARDING VALIDATION SCHEMAS
   Lightweight — most fields are optional since users can skip.
   ═══════════════════════════════════════════════════════════════ */

/** Screen 2: Identity */
export const identitySchema = z.object({
  gender: z
    .enum(['womens', 'mens', 'both', 'not-specified'])
    .optional(),
  height: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val || val.trim() === '') return true;
        // Accept formats: "170", "170cm", "5'8", "5'8\""
        return /^(\d{2,3}\s*cm?|[3-7]'(\d{1,2})"?)$/.test(val.trim());
      },
      { message: "Hmm, that doesn't look right. Try something like 170 cm or 5'8\"." },
    ),
  bodyShape: z
    .enum(['slim', 'athletic', 'curvy', 'broad', 'petite'])
    .optional(),
});

/** Screen 3: Palette */
export const paletteSchema = z.object({
  palettes: z
    .array(z.string())
    .max(3, 'Three is the sweet spot. Deselect one to change your mind.'),
});

/** Screen 4: Lifestyle */
export const lifestyleSchema = z.object({
  occasions: z.array(z.string()),
  climate: z.string().optional(),
  goals: z
    .array(z.string())
    .max(2, 'Two goals keep things focused. Deselect one to switch.'),
});

/** Screen 5: Standards */
export const standardsSchema = z.object({
  budgetTier: z.string().optional(),
  brands: z
    .array(z.string())
    .max(5, 'Five gives us a clear picture. Deselect one to change your mind.'),
});

/** Combined schema for the full onboarding submission. */
export const onboardingSubmitSchema = z.object({
  gender: z.string().optional(),
  height: z.string().optional(),
  bodyShape: z.string().optional(),
  palettes: z.array(z.string()),
  occasions: z.array(z.string()),
  climate: z.string().optional(),
  goals: z.array(z.string()),
  budgetTier: z.string().optional(),
  brands: z.array(z.string()),
});

export type IdentityFormData = z.infer<typeof identitySchema>;
export type PaletteFormData = z.infer<typeof paletteSchema>;
export type LifestyleFormData = z.infer<typeof lifestyleSchema>;
export type StandardsFormData = z.infer<typeof standardsSchema>;
export type OnboardingSubmitData = z.infer<typeof onboardingSubmitSchema>;

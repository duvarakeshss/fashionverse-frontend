import { z } from 'zod';

/**
 * Registration form schema.
 * Source of truth: app/schemas/auth.py → UserRegisterRequest
 * - name: min 1, max 100
 * - email: valid email format
 * - password: min 6, max 100
 */
export const registerSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be under 100 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address')
    .max(255, 'Email must be under 255 characters'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password must be under 100 characters'),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

/**
 * Login form schema.
 * Source of truth: app/schemas/auth.py → UserLoginRequest
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Email verification schema.
 * Source of truth: app/schemas/auth.py → UserVerifyRequest
 * - code: exactly 6 digits
 */
export const verifySchema = z.object({
  email: z
    .string()
    .email('Enter a valid email address'),
  code: z
    .string()
    .length(6, 'Enter all 6 digits')
    .regex(/^\d{6}$/, 'Code must be 6 digits'),
});

export type VerifyFormData = z.infer<typeof verifySchema>;

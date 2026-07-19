import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import { ROUTES } from '@/constants/routes';
import type { User } from '@/types/user.types';
import type { RegisterPayload, VerifyNavigationState } from '../types/auth.types';
import toast from 'react-hot-toast';

/**
 * Mutation hook for user registration.
 * Calls POST /auth/register → UserResponse (201).
 * On success: navigates to email verification page.
 */
export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const response = await apiClient.post<User>(
        ENDPOINTS.AUTH.REGISTER,
        payload,
      );
      // Backend returns UserResponse directly (no wrapper)
      return response.data;
    },
    onSuccess: (_data, variables) => {
      toast.success('Account created! Check your email for the verification code.');

      const state: VerifyNavigationState = {
        email: variables.email,
      };
      navigate(ROUTES.VERIFY_EMAIL, { state });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Registration failed. Please try again.');
    },
  });
}

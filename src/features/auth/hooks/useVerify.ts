import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import { ROUTES } from '@/constants/routes';
import type { VerifyPayload, VerifyResponse } from '../types/auth.types';
import toast from 'react-hot-toast';

/**
 * Mutation hook for email verification.
 * Calls POST /auth/verify → { success: true, message: "..." }
 * On success: navigates to login page.
 */
export function useVerify() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (payload: VerifyPayload) => {
      const response = await apiClient.post<VerifyResponse>(
        ENDPOINTS.AUTH.VERIFY,
        payload,
      );
      // Backend returns { success, message } directly
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Email verified! You can now log in.');
      navigate(ROUTES.LOGIN, { replace: true });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Verification failed. Please try again.');
    },
  });
}

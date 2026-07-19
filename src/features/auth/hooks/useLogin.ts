import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import { useAuth } from '@/contexts/auth.context';
import { ROUTES } from '@/constants/routes';
import type { LoginPayload, TokenResponse } from '../types/auth.types';
import toast from 'react-hot-toast';

/**
 * Mutation hook for email + password login.
 * Calls POST /auth/login → TokenResponse.
 * On success: stores token + user, redirects to dashboard.
 * On 403: user is not verified → redirect to verify page.
 */
export function useLogin() {
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();

  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const response = await apiClient.post<TokenResponse>(
        ENDPOINTS.AUTH.LOGIN,
        payload,
      );
      // Backend returns TokenResponse directly (no wrapper)
      return response.data;
    },
    onSuccess: (data) => {
      loginWithToken(data.access_token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate(ROUTES.DASHBOARD, { replace: true });
    },
    onError: (error: Error & { statusCode?: number }) => {
      if (error.statusCode === 403) {
        // User not verified — redirect to verification page
        toast.error('Please verify your email first.');
      } else {
        toast.error(error.message || 'Login failed. Please try again.');
      }
    },
  });
}

import { type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';
import { queryClient } from '@/lib/queryClient';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { MotionProvider } from '@/providers/MotionProvider';
import { AuthProvider } from '@/providers/AuthProvider';

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Composed provider tree — order matters:
 * 1. QueryClientProvider (outermost — needed by AuthProvider)
 * 2. ThemeProvider (UI state, no dependencies)
 * 3. MotionProvider (UI state, no dependencies)
 * 4. AuthProvider (needs Query + Router context)
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MotionProvider>
          <AuthProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'var(--color-surface)',
                  color: 'var(--color-foreground)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                  boxShadow: 'var(--shadow-lg)',
                },
                success: {
                  iconTheme: {
                    primary: 'hsl(152 55% 42%)',
                    secondary: 'white',
                  },
                },
                error: {
                  iconTheme: {
                    primary: 'hsl(0 72% 55%)',
                    secondary: 'white',
                  },
                },
              }}
            />
          </AuthProvider>
        </MotionProvider>
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

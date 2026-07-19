import { type ReactNode, useState, useEffect, useCallback, useMemo } from 'react';
import { ThemeContext, type Theme } from '@/contexts/theme.context';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MEDIA_QUERIES } from '@/constants/breakpoints';

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
}

/**
 * Theme provider managing light/dark mode with system preference detection.
 *
 * Priority: User selection > System preference > Default (light)
 * Persists choice in localStorage.
 * Toggles `.dark` class on `<html>` element for Tailwind CSS.
 */
export function ThemeProvider({ children, defaultTheme = 'system' }: ThemeProviderProps) {
  const [theme, setTheme] = useLocalStorage<Theme>('fashionverse-theme', defaultTheme);
  const prefersDark = useMediaQuery(MEDIA_QUERIES.DARK_MODE);

  const resolvedTheme = useMemo((): 'light' | 'dark' => {
    if (theme === 'system') {
      return prefersDark ? 'dark' : 'light';
    }
    return theme;
  }, [theme, prefersDark]);

  // Apply dark class to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
  }, [resolvedTheme]);

  const handleSetTheme = useCallback(
    (newTheme: Theme) => {
      setTheme(newTheme);
    },
    [setTheme],
  );

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme: handleSetTheme,
    }),
    [theme, resolvedTheme, handleSetTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

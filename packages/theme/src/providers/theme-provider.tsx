import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react';

import { themeConfig } from '../config';
import { ThemeContext } from '../context';
import type { ThemeAccentColor, Theme } from '../types';

function getSystemTheme(): Exclude<Theme, 'system'> {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (
      (localStorage.getItem(themeConfig.storageKey) as Theme | null) ?? themeConfig.defaultTheme
    );
  });

  const [accent, setAccentState] = useState<ThemeAccentColor>(() => {
    return (
      (localStorage.getItem(themeConfig.accentStorageKey) as ThemeAccentColor | null) ??
      themeConfig.defaultAccent
    );
  });

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(
    theme === 'system' ? getSystemTheme() : theme,
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const updateTheme = () => {
      setResolvedTheme(theme === 'system' ? getSystemTheme() : theme);
    };

    updateTheme();

    media.addEventListener('change', updateTheme);

    return () => media.removeEventListener('change', updateTheme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.dataset.accent = accent;

    localStorage.setItem(themeConfig.storageKey, theme);
    localStorage.setItem(themeConfig.accentStorageKey, accent);
  }, [theme, resolvedTheme, accent]);

  const setTheme = useCallback((theme: Theme) => {
    setThemeState(theme);
  }, []);

  const setAccent = useCallback((accent: ThemeAccentColor) => {
    setAccentState(accent);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const current = prev === 'system' ? getSystemTheme() : prev;
      return current === 'dark' ? 'light' : 'dark';
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      accent,
      setTheme,
      setAccent,
      toggleTheme,
    }),
    [theme, resolvedTheme, accent, setTheme, setAccent, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

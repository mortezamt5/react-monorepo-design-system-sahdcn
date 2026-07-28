export const themes = ['light', 'dark', 'system'] as const;
export type ThemeAccentColor = 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'cyan';
export type Theme = (typeof themes)[number];

export interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  accent: ThemeAccentColor;

  setTheme: (theme: Theme) => void;
  setAccent: (accent: ThemeAccentColor) => void;

  toggleTheme: () => void;
}
